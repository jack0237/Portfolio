// Constantes publiques du site (aucun secret ici).
export const SITE_URL = "https://jack0237.com";
export const CONTACT_EMAIL = "jasonngueguim@gmail.com";
export const CONTACT_MAILTO = `mailto:${CONTACT_EMAIL}`;
export const RELANCEO_URL = "https://relanceo.cloud/";
export const KIBLEO_URL = "https://kibleo.com/";

/**
 * Clé IndexNow (SEO.md 6.8, P2-5). Publique par conception : le moteur la vérifie en lisant
 * `public/<clé>.txt`, qui doit contenir exactement cette valeur. Changer les deux ensemble.
 */
export const INDEXNOW_KEY = "b93a7a27a55724d8bd05496cf48025e1";

export const SOCIALS = [
  { key: "github", label: "GitHub", href: "https://github.com/jack0237" },
  { key: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/ngueguim-wilfried/" },
  { key: "x", label: "X", href: "https://x.com/Jason_0237" },
] as const;

export const PORTRAIT_URL = "/images/portrait/portrait-desature-800.webp";

// Injectée au build par next.config.ts (donnée réelle, pas inventée).
export const BUILD_DATE_ISO = process.env.NEXT_PUBLIC_BUILD_DATE ?? new Date().toISOString();

/**
 * Date (AAAA-MM-JJ) de la dernière modification **significative** du contenu de chaque page, FR et EN ensemble :
 * textes, projets, CV, titre ou description. Pas la date du build : Google ignore un `lastmod` qui change à chaque
 * déploiement (SEO.md 6.2, P1-5). À mettre à jour à la main dans le même commit que le changement de contenu ;
 * une retouche de style ou de code sans effet sur le texte ne la change pas.
 * Sitemap (`src/app/sitemap.ts`) et `dateModified` du `ProfilePage` de l'Accueil.
 */
export const CONTENT_UPDATED = {
  home: "2026-12-08",
  projects: "2026-12-09",
  resume: "2026-12-05",
  blog: "2026-12-09",
} as const;

export type Locale = "fr" | "en";

/** CV en PDF dans la langue de la page (BRIEF, lot 3) : FR et EN, générés depuis le contenu de /resume. */
export const cvPath = (locale: Locale) =>
  locale === "fr" ? "/CV-Wilfried-NGUEGUIM.pdf" : "/Resume-Wilfried-NGUEGUIM-EN.pdf";

export const homePath = (locale: Locale) => (locale === "fr" ? "/" : "/en");
/** Chemin d'une page dans une langue donnée (slugs identiques, préfixe /en). */
export const localePath = (locale: Locale, path: string) =>
  locale === "fr" ? path : path === "/" ? "/en" : `/en${path}`;
