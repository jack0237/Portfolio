import { getDictionary } from "@/i18n/dictionaries";
import { SITE_URL, homePath, type Locale } from "@/lib/site";

// JSON-LD injecté côté serveur ; « < » échappé contre l'injection (doc Next.js, guide JSON-LD).
export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

/**
 * Identité de l'auteur du site, en ligne (`@type`, `name`, `url`), reprise par le `Person` complet du layout
 * (`RootDocument`) et par `author` / `publisher` du `BlogPosting` (AUDIT SEO-02). Jamais d'e-mail ni de téléphone.
 */
export const PERSON_REF = {
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: "Wilfried NGUEGUIM",
  alternateName: "Jack0237",
  url: `${SITE_URL}/`,
} as const;

/**
 * `BreadcrumbList` (SEO.md 6.2, P2-1) : Accueil de la langue, puis les pages données (nom affiché, chemin).
 * Sans `@context` : à placer dans un `@graph` ou à passer à `breadcrumbJsonLd`. URLs absolues.
 */
export function breadcrumbList(locale: Locale, trail: Array<{ name: string; path: string }>) {
  const items = [{ name: getDictionary(locale).meta.breadcrumbHome, path: homePath(locale) }, ...trail];
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: it.path === "/" ? `${SITE_URL}/` : `${SITE_URL}${it.path}`,
    })),
  };
}

/** Fil d'Ariane seul, prêt à injecter (pages Projets, CV, Blog). */
export function Breadcrumbs({ locale, name, path }: { locale: Locale; name: string; path: string }) {
  return <JsonLd data={{ "@context": "https://schema.org", ...breadcrumbList(locale, [{ name, path }]) }} />;
}
