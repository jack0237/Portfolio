import type { Dictionary } from "@/i18n/dictionaries";
import { CONTACT_EMAIL, CONTACT_MAILTO, SOCIALS, cvPath } from "@/lib/site";
import { ExternalLink } from "@/site/components/ExternalLink";
import { Icon } from "@/site/components/Icon";

// Parlons-en (DESIGN.md 6.6) : bandeau jaune pleine largeur, section de l'Accueil.
// « M'écrire » est le bouton principal de la zone : il ouvre la popup de contact (data-contact), avec mailto:
// en repli sans JavaScript. L'adresse reste écrite en clair (lien mailto: ordinaire). Pas de téléphone.
export function ContactSection({ dict, id }: { dict: Dictionary; id: string }) {
  const c = dict.home.contact;
  return (
    <section id={id} className="section band" aria-labelledby="contact-title">
      <div className="container">
        <h2 id="contact-title" className="contact__title">
          {c.title}
        </h2>
        <p className="contact__text text-lead">{c.text}</p>
        <div className="actions contact__actions">
          <a className="btn btn--primary" href={CONTACT_MAILTO} data-contact="">
            {c.cta}
          </a>
          <a className="btn" href={cvPath(dict.locale)} download>
            {c.cv}
            <span className="sr-only">{c.cvSuffix}</span>
            <Icon name="arrowDown" className="ext" />
          </a>
        </div>
        <ul className="inline-links contact__links" role="list" aria-label={c.profilesLabel}>
          {SOCIALS.map((s) => (
            <li key={s.key}>
              <ExternalLink href={s.href} newTab={dict.newTab}>
                {s.label}
              </ExternalLink>
            </li>
          ))}
          <li>
            <a href={CONTACT_MAILTO}>{CONTACT_EMAIL}</a>
          </li>
        </ul>
      </div>
    </section>
  );
}
