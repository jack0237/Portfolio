import { getDictionary } from "@/i18n/dictionaries";
import { getLatestPosts } from "@/lib/api";
import { SITE_URL, BUILD_DATE_ISO, type Locale } from "@/lib/site";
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

// Accueil (DESIGN.md 5.1) : hero, projets, services, stack, blog, contact. FR à « / », EN à « /en ».
// Tout est rendu côté serveur ; seul le menu mobile de l'en-tête est un composant client.
export async function HomePage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const posts = await getLatestPosts(3);
  const url = locale === "fr" ? `${SITE_URL}/` : `${SITE_URL}/en`;
  const ids = anchors(locale);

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
        dateModified: BUILD_DATE_ISO,
      },
    ],
  };

  return (
    <>
      <JsonLd data={graph} />
      <Header locale={locale} dict={dict} alternates={ALTERNATES} />
      <main id="main" tabIndex={-1} className="home">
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
