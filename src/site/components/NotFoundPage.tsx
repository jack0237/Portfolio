import { getDictionary } from "@/i18n/dictionaries";
import { homePath, type Locale } from "@/lib/site";
import { Footer } from "./Footer";
import { Header } from "./Header";

// 404 dans les groupes de routes (fr) et (en) : notFound() d'une page (article inconnu…).
// Même contenu que la 404 globale (global-not-found.tsx), dans la langue du groupe, avec
// l'en-tête et le pied de page du site. Refonte complète prévue au lot 5 (DESIGN.md 5.6).
export function NotFoundPage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const t = dict.notFound;
  const otherLocale: Locale = locale === "fr" ? "en" : "fr";
  const other = getDictionary(otherLocale).notFound;
  const alternates = { fr: "/", en: "/en" };
  return (
    <>
      <Header locale={locale} dict={dict} alternates={alternates} />
      <main id="main" tabIndex={-1} className="container nf">
        <p className="nf__lead">{locale === "fr" ? "Erreur 404" : "Error 404"}</p>
        <h1 className="nf__code">{t.title}</h1>
        <p className="nf__lead">{t.text}</p>
        <div className="nf__links">
          <a className="btn btn--primary" href={homePath(locale)}>
            {t.back}
          </a>
          <a className="btn" href={homePath(otherLocale)} lang={otherLocale} hrefLang={otherLocale}>
            {other.back}
          </a>
        </div>
      </main>
      <Footer locale={locale} dict={dict} alternates={alternates} />
    </>
  );
}
