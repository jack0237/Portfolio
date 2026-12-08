import { getDictionary } from "@/i18n/dictionaries";
import { getLatestPosts, postUpdatedISO } from "@/lib/api";
import { CONTENT_UPDATED, SITE_URL, type Locale } from "@/lib/site";
import { Footer } from "@/site/components/Footer";
import { Header } from "@/site/components/Header";
import { JsonLd } from "@/site/components/JsonLd";
import { BlogSection } from "./BlogSection";
import { ContactSection } from "./ContactSection";
import { Hero } from "./Hero";
import { ProjectsSection } from "./ProjectsSection";
import { ServicesSection } from "./ServicesSection";
import { StackSection } from "./StackSection";

const ALTERNATES = { fr: "/", en: "/en" };

/** Ancres de l'Accueil, dans la langue de la page. */
export const anchors = (locale: Locale) => ({
  projects: locale === "fr" ? "projets" : "projects",
  contact: "contact",
});

// Accueil (DESIGN.md 6) : hero, projets, services, stack, blog, contact. FR à « / », EN à « /en ».
// La bande jaune du haut est formée de trois blocs contigus (en-tête, hero, titre des Projets) :
// le hero reste dans <main> et le titre « Projets » dans sa section. Tout est rendu côté serveur ;
// seuls le menu mobile de l'en-tête et la popup de contact (montée par le pied de page) sont des composants client.
export async function HomePage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const posts = await getLatestPosts(3);
  const url = locale === "fr" ? `${SITE_URL}/` : `${SITE_URL}/en`;
  const ids = anchors(locale);
  // Dernière modification réelle du contenu (textes de l'Accueil ou dernier article affiché), pas la date du build.
  const dateModified = new Date(
    Math.max(
      Date.parse(CONTENT_UPDATED.home),
      ...posts.map((p) => Date.parse(postUpdatedISO(p) ?? "")).filter(Number.isFinite)
    )
  ).toISOString();

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: "Jack0237",
        alternateName: "Wilfried NGUEGUIM",
        url: `${SITE_URL}/`,
        inLanguage: ["fr", "en"],
        publisher: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "ProfilePage",
        url,
        inLanguage: locale,
        mainEntity: { "@id": `${SITE_URL}/#person` },
        dateModified,
      },
    ],
  };

  return (
    <>
      <JsonLd data={graph} />
      <Header locale={locale} dict={dict} alternates={ALTERNATES} />
      <main id="main" tabIndex={-1}>
        <Hero dict={dict} ids={ids} />
        <ProjectsSection dict={dict} locale={locale} id={ids.projects} />
        <ServicesSection dict={dict} contactId={ids.contact} />
        <StackSection dict={dict} />
        <BlogSection dict={dict} locale={locale} posts={posts} />
        <ContactSection dict={dict} id={ids.contact} />
      </main>
      <Footer locale={locale} dict={dict} alternates={ALTERNATES} />
    </>
  );
}
