// Règles du formulaire de contact, partagées par la popup (client) et la route /api/contact (serveur)
// pour que les deux valident exactement la même chose (docs/DESIGN.md 5, « Popup de contact »).
// Les clés d'erreur sont celles de `contactDialog.error` (CONTENT.md 9.3).

export const NAME_MAX = 100;
export const EMAIL_MAX = 254;
export const MESSAGE_MIN = 10;
export const MESSAGE_MAX = 5000;
/** Délai minimal entre l'ouverture de la popup et l'envoi (anti-spam). */
export const MIN_FILL_MS = 3000;

export type ContactField = "name" | "email" | "message";
export type ContactErrorKey =
  | "nameRequired"
  | "emailRequired"
  | "emailInvalid"
  | "messageRequired"
  | "messageTooShort"
  | "messageTooLong";
export type ContactErrors = Partial<Record<ContactField, ContactErrorKey>>;
export type ContactValues = Record<ContactField, string>;

/** Ordre des champs dans le formulaire (focus sur le premier en erreur). */
export const CONTACT_FIELDS: readonly ContactField[] = ["name", "email", "message"];

// Partie locale et domaine sans espace, sans caractère de contrôle ni « @ < > ( ) , ; : " [ ] \ » (refuse par exemple
// « a,b@c.com » ou « a@b.co> ») ; domaine à points, extension de 2 caractères au moins.
const EMAIL_RE =
  /^[^\s@<>(),;:"[\]\\\x00-\x1f\x7f]+@(?:[^\s@<>(),;:"[\]\\.\x00-\x1f\x7f]+\.)+[^\s@<>(),;:"[\]\\.\x00-\x1f\x7f]{2,}$/;

/**
 * Nom sur une ligne (utilisé en en-tête d'e-mail) : caractères de contrôle remplacés par une espace,
 * puis tout blanc (dont \r, \n et les séparateurs de ligne Unicode, couverts par \s) réduit à une espace.
 */
export const singleLine = (value: string) =>
  value.replace(/[\x00-\x1f\x7f]+/g, " ").replace(/\s+/g, " ").trim();

/** Valeurs telles qu'elles sont validées et envoyées : nom sur une ligne, e-mail et message sans espaces en bord. */
export const normalizeContact = (values: ContactValues): ContactValues => ({
  name: singleLine(values.name),
  email: values.email.trim(),
  message: values.message.trim(),
});

/**
 * Erreurs par champ, sur des valeurs déjà normalisées. La longueur maximale du nom n'a pas de message
 * (CONTENT 9.3) : le champ porte `maxLength`, et la route refuse un nom trop long (400).
 */
export function validateContact({ name, email, message }: ContactValues): ContactErrors {
  const errors: ContactErrors = {};
  if (!name) errors.name = "nameRequired";
  if (!email) errors.email = "emailRequired";
  else if (email.length > EMAIL_MAX || !EMAIL_RE.test(email)) errors.email = "emailInvalid";
  if (!message) errors.message = "messageRequired";
  else if (message.length < MESSAGE_MIN) errors.message = "messageTooShort";
  else if (message.length > MESSAGE_MAX) errors.message = "messageTooLong";
  return errors;
}
