import type { Metadata, Viewport } from "next";
import { getDictionary } from "@/i18n/dictionaries";
import { SITE_URL, type Locale } from "@/lib/site";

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
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  formatDetection: { telephone: false },
};

export const baseViewport: Viewport = {
  themeColor: "#FFD43B",
  colorScheme: "light",
};

/**
 * Métadonnées d'une page refaite : title absolu, description, Open Graph et Twitter avec l'image de
 * partage de l'Accueil, canonical propre à la langue, hreflang réciproques + x-default (FR).
 */
function refreshedMetadata(
  locale: Locale,
  paths: { fr: string; en: string },
  m: { title: string; description: string; ogDescription: string }
): Metadata {
  const { ogLocale, ogAlt } = getDictionary(locale).meta;
  const url = paths[locale];
  const image = `/og/og-home-${locale}.png`;
  return {
    title: { absolute: m.title },
    description: m.description,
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
      images: [{ url: image, width: 1200, height: 630, alt: ogAlt, type: "image/png" }],
    },
    twitter: {
      card: "summary_large_image",
      creator: "@Jason_0237",
      title: m.title,
      description: m.ogDescription,
      images: [{ url: image, alt: ogAlt }],
    },
  };
}

/** Métadonnées de l'Accueil (SEO.md 3.2, CONTENT.md 0). */
export const homeMetadata = (locale: Locale) =>
  refreshedMetadata(locale, { fr: "/", en: "/en" }, getDictionary(locale).meta);

/** Métadonnées de la page Projets (CONTENT.md 6.1). */
export const projectsMetadata = (locale: Locale) =>
  refreshedMetadata(locale, { fr: "/projects", en: "/en/projects" }, getDictionary(locale).projects.meta);

/** Métadonnées de la page CV (CONTENT.md 7.1). */
export const resumeMetadata = (locale: Locale) =>
  refreshedMetadata(locale, { fr: "/resume", en: "/en/resume" }, getDictionary(locale).resume.meta);

/** Métadonnées de la liste du blog (CONTENT.md 8.1). */
export const blogMetadata = (locale: Locale) =>
  refreshedMetadata(locale, { fr: "/blog", en: "/en/blog" }, getDictionary(locale).blog.meta);
