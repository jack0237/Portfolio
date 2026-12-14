import type { Metadata, Viewport } from "next";
import { getDictionary } from "@/i18n/dictionaries";
import { SITE_URL, type Locale } from "@/lib/site";

/**
 * Jetons de vérification de Google Search Console et de Bing Webmaster Tools (méthode « balise HTML »),
 * lus dans `GOOGLE_SITE_VERIFICATION` et `BING_SITE_VERIFICATION` au build (voir `.env.example`).
 * Variable vide ou absente : aucune balise. Les jetons ne sont jamais écrits dans le code (SEO.md 6.2, P2-8).
 */
function siteVerification(): Metadata["verification"] | undefined {
  const google = process.env.GOOGLE_SITE_VERIFICATION?.trim();
  const bing = process.env.BING_SITE_VERIFICATION?.trim();
  if (!google && !bing) return undefined;
  return {
    ...(google ? { google } : {}),
    ...(bing ? { other: { "msvalidate.01": bing } } : {}),
  };
}

const verification = siteVerification();

export const baseMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Wilfried NGUEGUIM | Jack0237", template: "%s | Jack0237" },
  applicationName: "Jack0237",
  authors: [{ name: "Wilfried NGUEGUIM", url: SITE_URL }],
  creator: "Wilfried NGUEGUIM",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon-32.png", sizes: "32x32", type: "image/png" },
      // Multiple de 48 px, la taille que Google recommande pour le favicon des résultats de recherche.
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  formatDetection: { telephone: false },
  ...(verification ? { verification } : {}),
};

export const baseViewport: Viewport = {
  themeColor: "#FFD43B",
  colorScheme: "light",
};

type PageMeta = { title: string; description: string; ogDescription: string; ogAlt: string };

/** Pages qui ont leur propre image de partage statique : `public/og/og-<page>-<langue>.png`. */
type OgPage = "home" | "projects" | "resume" | "blog";

/**
 * Image de partage d'une page (1200 x 630, PNG, SEO.md P1-6) : rendue depuis `docs/directions/og/og-home.html`
 * par `render.mjs --public`, avec son texte alternatif (CONTENT.md 10). Mêmes valeurs pour Open Graph et X.
 */
const ogImage = (page: OgPage, locale: Locale, alt: string) => ({
  url: `/og/og-${page}-${locale}.png`,
  width: 1200,
  height: 630,
  alt,
  type: "image/png",
});

/**
 * Métadonnées d'une page refaite : title absolu, description, Open Graph et Twitter avec l'image de partage
 * propre à la page et à la langue, canonical propre à la langue, hreflang réciproques + x-default (FR).
 * `robots` : seulement pour une exception (blog vide).
 */
function refreshedMetadata(
  locale: Locale,
  page: OgPage,
  paths: { fr: string; en: string },
  m: PageMeta,
  robots?: Metadata["robots"]
): Metadata {
  const { ogLocale } = getDictionary(locale).meta;
  const url = paths[locale];
  const image = ogImage(page, locale, m.ogAlt);
  return {
    title: { absolute: m.title },
    description: m.description,
    ...(robots ? { robots } : {}),
    alternates: {
      canonical: url,
      languages: { fr: paths.fr, en: paths.en, "x-default": paths.fr },
    },
    openGraph: {
      type: "website",
      url,
      siteName: "Jack0237",
      title: m.title,
      description: m.ogDescription,
      locale: ogLocale,
      alternateLocale: locale === "fr" ? ["en_US"] : ["fr_FR"],
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      creator: "@Jason_0237",
      title: m.title,
      description: m.ogDescription,
      images: [image],
    },
  };
}

/** Métadonnées de l'Accueil (SEO.md 3.2 et 6.3, CONTENT.md 0). */
export const homeMetadata = (locale: Locale) =>
  refreshedMetadata(locale, "home", { fr: "/", en: "/en" }, getDictionary(locale).meta);

/** Métadonnées de la page Projets (CONTENT.md 6.1, SEO.md 6.3). */
export const projectsMetadata = (locale: Locale) =>
  refreshedMetadata(locale, "projects", { fr: "/projects", en: "/en/projects" }, getDictionary(locale).projects.meta);

/** Métadonnées de la page CV (CONTENT.md 7.1). */
export const resumeMetadata = (locale: Locale) =>
  refreshedMetadata(locale, "resume", { fr: "/resume", en: "/en/resume" }, getDictionary(locale).resume.meta);

/**
 * Métadonnées de la liste du blog (CONTENT.md 8.1, SEO.md 6.3). `indexable` faux seulement quand l'API confirme
 * qu'il n'y a aucun article (une API en erreur laisse la page indexable, AUDIT SEO-01) : `noindex, follow`
 * (décision du 2026-12-08, SEO.md 6.2 P2-6), pour ne pas indexer une page vide. La page redevient indexable
 * d'elle-même à la régénération qui suit le premier article (ISR 300 s ou revalidation à la demande), en même
 * temps qu'elle entre au sitemap. FR et EN lisent la même liste : les deux versions changent ensemble.
 */
export const blogMetadata = (locale: Locale, indexable: boolean) =>
  refreshedMetadata(
    locale,
    "blog",
    { fr: "/blog", en: "/en/blog" },
    getDictionary(locale).blog.meta,
    indexable ? undefined : { index: false, follow: true }
  );
