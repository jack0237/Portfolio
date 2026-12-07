"use client";

import {
  useCallback,
  useEffect,
  useEffectEvent,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type PointerEvent as ReactPointerEvent,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
} from "react";
import { flushSync } from "react-dom";
import type { Dictionary } from "@/i18n/dictionaries";
import { CONTACT_EMAIL, CONTACT_MAILTO, type Locale } from "@/lib/site";
import { Icon } from "@/site/components/Icon";
import {
  CONTACT_FIELDS,
  EMAIL_MAX,
  NAME_MAX,
  normalizeContact,
  validateContact,
  type ContactErrors,
  type ContactField,
  type ContactValues,
} from "./validation";

type Texts = Dictionary["contactDialog"];
type ServerError = "network" | "rateLimited";

const EMPTY: ContactValues = { name: "", email: "", message: "" };

/** Remplace le marqueur {email} par un vrai lien mailto (composant, jamais de HTML concaténé). */
function withEmailLink(text: string): ReactNode {
  const [before, after = ""] = text.split("{email}");
  return (
    <>
      {before}
      <a href={CONTACT_MAILTO}>{CONTACT_EMAIL}</a>
      {after}
    </>
  );
}

/** Libellé visible au-dessus, aide puis erreur sous le champ, reliées par aria-describedby. */
function Field({
  id,
  label,
  help,
  error,
  children,
}: {
  id: string;
  label: string;
  help?: string;
  error?: string;
  children: (describedBy: string | undefined) => ReactNode;
}) {
  const ids = [help ? `${id}-help` : "", error ? `${id}-error` : ""].filter(Boolean).join(" ");
  return (
    <div className="contact-form__field">
      <label className="contact-form__label" htmlFor={id}>
        {label}
      </label>
      {children(ids || undefined)}
      {help ? (
        <p id={`${id}-help`} className="contact-form__help">
          {help}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} className="contact-form__error">
          {error}
        </p>
      ) : null}
    </div>
  );
}

// Popup de contact (DESIGN.md 5, « Popup de contact ») : <dialog> natif ouvert par showModal()
// (piège du focus, Échap et inertie du reste gérés par le navigateur), sans animation.
// Montée une fois par page par le pied de page. Les déclencheurs sont des liens rendus côté serveur
// avec `data-contact` et un href de repli (section #contact de l'Accueil ou mailto:) : un seul écouteur
// délégué sur le document les intercepte quand le JavaScript est chargé.
export function ContactDialog({ locale, t }: { locale: Locale; t: Texts }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const startedAtRef = useRef<number | null>(null);
  const pressedOnBackdropRef = useRef(false);
  // Verrou synchrone contre la double soumission (l'état `sending` n'est lu qu'au rendu suivant).
  const sendingRef = useRef(false);
  const [values, setValues] = useState<ContactValues>(EMPTY);
  const [trap, setTrap] = useState("");
  const [errors, setErrors] = useState<ContactErrors>({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [serverError, setServerError] = useState<ServerError | null>(null);
  const id = useId();
  const titleId = `${id}-title`;
  const fieldId = (field: ContactField) => `${id}-${field}`;

  const focusField = (field: ContactField) => {
    const el = formRef.current?.elements.namedItem(field);
    if (el instanceof HTMLElement) el.focus();
  };

  const open = useEffectEvent((trigger: HTMLElement) => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    triggerRef.current = trigger;
    // Après un envoi réussi, un nouveau formulaire vide ; sinon le brouillon est conservé.
    flushSync(() => {
      setSent(false);
      setServerError(null);
    });
    // Horodatage de la première ouverture du brouillon (délai minimal anti-spam côté serveur).
    startedAtRef.current ??= Date.now();
    dialog.showModal();
    focusField("name");
  });

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      // Ctrl / Cmd / Maj + clic ou clic du milieu : le lien de repli garde son comportement.
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const trigger = e.target instanceof Element ? e.target.closest<HTMLElement>("a[data-contact]") : null;
      if (!trigger || typeof dialogRef.current?.showModal !== "function") return;
      e.preventDefault();
      open(trigger);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const close = () => dialogRef.current?.close();

  // Événement « close » (bouton, Échap, voile) : le focus revient au déclencheur.
  const handleClose = () => {
    const trigger = triggerRef.current;
    triggerRef.current = null;
    if (trigger?.isConnected) trigger.focus();
  };

  // Clic sur le voile : la cible est le <dialog> lui-même (le contenu le remplit entièrement).
  // L'appui doit aussi commencer sur le voile, pour qu'une sélection de texte glissée hors de la boîte ne ferme pas.
  const handlePointerDown = (e: ReactPointerEvent<HTMLDialogElement>) => {
    pressedOnBackdropRef.current = e.target === e.currentTarget;
  };
  const handleDialogClick = (e: ReactMouseEvent<HTMLDialogElement>) => {
    if (pressedOnBackdropRef.current && e.target === e.currentTarget) close();
    pressedOnBackdropRef.current = false;
  };

  const handleChange = (field: ContactField) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const next = { ...values, [field]: e.target.value };
    setValues(next);
    // Une erreur affichée disparaît dès que le champ devient valide (pas de nouveau message en cours de frappe).
    if (errors[field] && !validateContact(normalizeContact(next))[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (sendingRef.current) return;
    const data = normalizeContact(values);
    const found = validateContact(data);
    const firstInvalid = CONTACT_FIELDS.find((field) => found[field]);
    if (firstInvalid) {
      // Rendu des erreurs (aria-invalid, texte lié) avant de déplacer le focus, pour qu'elles soient lues.
      flushSync(() => {
        setErrors(found);
        setServerError(null);
      });
      focusField(firstInvalid);
      return;
    }

    sendingRef.current = true;
    setErrors({});
    setServerError(null);
    setSending(true);
    // Toute réponse autre que 200 et 429 (400 TOO_FAST si l'envoi suit de trop près l'ouverture, 502, 503)
    // ou une coupure réseau : message « network » avec l'adresse e-mail ; les champs restent remplis.
    let failure: ServerError = "network";
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, contact_ref: trap, startedAt: startedAtRef.current ?? 0, locale }),
      });
      if (res.ok) {
        setValues(EMPTY);
        setTrap("");
        startedAtRef.current = null;
        setSent(true);
        setSending(false);
        sendingRef.current = false;
        return;
      }
      if (res.status === 429) failure = "rateLimited";
    } catch {
      // Réseau coupé : message « network ».
    }
    setSending(false);
    sendingRef.current = false;
    setServerError(failure);
  };

  // La zone de succès reçoit le focus à son apparition (référence stable : une seule fois).
  const focusOnMount = useCallback((el: HTMLDivElement | null) => el?.focus(), []);

  return (
    <dialog
      ref={dialogRef}
      className="contact-dialog"
      aria-labelledby={titleId}
      onClose={handleClose}
      onPointerDown={handlePointerDown}
      onClick={handleDialogClick}
    >
      <div className="contact-dialog__inner">
        <div className="contact-dialog__head">
          <h2 id={titleId} className="contact-dialog__title">
            {t.title}
          </h2>
          <button type="button" className="contact-dialog__close" onClick={close}>
            <Icon name="close" className="contact-dialog__icon" />
            <span className="sr-only">{t.close}</span>
          </button>
        </div>

        {sent ? (
          <>
            <div ref={focusOnMount} role="status" tabIndex={-1} className="contact-dialog__done">
              <h3 className="contact-dialog__done-title">{t.success.title}</h3>
              <p>{t.success.text}</p>
            </div>
            <button type="button" className="btn btn--primary contact-dialog__done-close" onClick={close}>
              {t.success.close}
            </button>
          </>
        ) : (
          <>
            <p className="contact-dialog__intro">{t.intro}</p>
            <form ref={formRef} className="contact-form" aria-label={t.formAria} noValidate onSubmit={handleSubmit}>
              <Field id={fieldId("name")} label={t.name.label} error={errors.name && t.error[errors.name]}>
                {(describedBy) => (
                  <input
                    id={fieldId("name")}
                    name="name"
                    type="text"
                    className="contact-form__input"
                    autoComplete="name"
                    maxLength={NAME_MAX}
                    required
                    value={values.name}
                    onChange={handleChange("name")}
                    aria-invalid={errors.name ? true : undefined}
                    aria-describedby={describedBy}
                  />
                )}
              </Field>
              <Field id={fieldId("email")} label={t.email.label} error={errors.email && t.error[errors.email]}>
                {(describedBy) => (
                  <input
                    id={fieldId("email")}
                    name="email"
                    type="email"
                    className="contact-form__input"
                    autoComplete="email"
                    autoCapitalize="off"
                    spellCheck={false}
                    maxLength={EMAIL_MAX}
                    required
                    value={values.email}
                    onChange={handleChange("email")}
                    aria-invalid={errors.email ? true : undefined}
                    aria-describedby={describedBy}
                  />
                )}
              </Field>
              <Field
                id={fieldId("message")}
                label={t.message.label}
                help={t.message.help}
                error={errors.message && t.error[errors.message]}
              >
                {(describedBy) => (
                  <textarea
                    id={fieldId("message")}
                    name="message"
                    className="contact-form__input contact-form__textarea"
                    rows={6}
                    required
                    value={values.message}
                    onChange={handleChange("message")}
                    aria-invalid={errors.message ? true : undefined}
                    aria-describedby={describedBy}
                  />
                )}
              </Field>

              {/* Champ piège anti-spam : hors écran, ignoré au clavier et par les lecteurs d'écran. */}
              <div className="contact-form__hp" aria-hidden="true">
                <label htmlFor={`${id}-ref`}>Ref.</label>
                <input
                  id={`${id}-ref`}
                  name="contact_ref"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={trap}
                  onChange={(e) => setTrap(e.target.value)}
                />
              </div>

              <div role="alert" className="contact-form__alert">
                {serverError ? <p>{withEmailLink(t.error[serverError])}</p> : null}
              </div>

              <div className="contact-form__actions">
                <button
                  type="submit"
                  className="btn btn--primary contact-form__submit"
                  aria-disabled={sending ? true : undefined}
                >
                  {sending ? t.submitting : t.submit}
                </button>
                <p className="contact-form__privacy">{t.privacy}</p>
              </div>
            </form>
          </>
        )}
      </div>
    </dialog>
  );
}
