// Constantes publiques du site (aucun secret ici).
export const SITE_URL = "https://jack0237.com";
export const CONTACT_EMAIL = "jasonngueguim@gmail.com";
export const CONTACT_MAILTO = `mailto:${CONTACT_EMAIL}`;
export const RELANCEO_URL = "https://relanceo.cloud/";
export const KIBLEO_URL = "https://kibleo.com/";

export const SOCIALS = [
  { key: "github", label: "GitHub", href: "https://github.com/jack0237" },
  { key: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/ngueguim-wilfried/" },
  { key: "x", label: "X", href: "https://x.com/Jason_0237" },
] as const;

export const PORTRAIT_URL = "/images/portrait/portrait-desature-800.webp";

// Injectée au build par next.config.ts (donnée réelle, pas inventée).
export const BUILD_DATE_ISO = process.env.NEXT_PUBLIC_BUILD_DATE ?? new Date().toISOString();

export type Locale = "fr" | "en";

/** CV en PDF dans la langue de la page (BRIEF, lot 3) : FR et EN, générés depuis le contenu de /resume. */
export const cvPath = (locale: Locale) =>
  locale === "fr" ? "/CV-Wilfried-NGUEGUIM.pdf" : "/Resume-Wilfried-NGUEGUIM-EN.pdf";

export const homePath = (locale: Locale) => (locale === "fr" ? "/" : "/en");
/** Chemin d'une page dans une langue donnée (slugs identiques, préfixe /en). */
export const localePath = (locale: Locale, path: string) =>
  locale === "fr" ? path : path === "/" ? "/en" : `/en${path}`;
