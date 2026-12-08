import { getDictionary } from "@/i18n/dictionaries";
import { homePath, type Locale } from "@/lib/site";
import { Footer } from "./Footer";
import { Header } from "./Header";

const ALTERNATES = { fr: "/", en: "/en" };

// 404 (DESIGN.md 8, CONTENT.md 8.6) : en-tête, bande jaune haute (H1, une phrase, bouton primaire « Retour à
// l'accueil »), pied de page normal, qui monte aussi la popup de contact. Le logo de l'en-tête et du pied de
// page est un <use> : le sprite (LogoSprite) vient de RootDocument, y compris pour la 404 globale.
// - 404 de groupe ((fr)/not-found, (en)/not-found) : une seule langue, celle du groupe (QA QL-05).
// - 404 globale (`bilingual`, URL sans préfixe inconnue) : la langue du visiteur est inconnue. Page en
//   français (langue de « / »), puis la version anglaise complète (titre, phrase, bouton secondaire vers
//   /en) dans un bloc `lang="en"` ; un seul H1 et un seul bouton primaire.
export function NotFoundPage({ locale, bilingual = false }: { locale: Locale; bilingual?: boolean }) {
  const dict = getDictionary(locale);
  const t = dict.notFound;
  const other: Locale = locale === "fr" ? "en" : "fr";
  const o = getDictionary(other).notFound;
  return (
    <div className="nf-page">
      <Header locale={locale} dict={dict} alternates={ALTERNATES} />
      <main id="main" tabIndex={-1} className="band nf">
        <div className="container">
          <h1 className="text-h1">{t.title}</h1>
          <p className="nf__text text-lead">{t.text}</p>
          <div className="page-band__actions">
            <a className="btn btn--primary" href={homePath(locale)}>
              {t.back}
            </a>
          </div>
          {bilingual && (
            <section className="nf__alt" lang={other} aria-labelledby="nf-alt-title">
              <h2 id="nf-alt-title" className="nf__alt-title">
                {o.title}
              </h2>
              <p className="nf__text">{o.text}</p>
              <div className="page-band__actions">
                <a className="btn" href={homePath(other)} hrefLang={other}>
                  {o.back}
                </a>
              </div>
            </section>
          )}
        </div>
      </main>
      <Footer locale={locale} dict={dict} alternates={ALTERNATES} />
    </div>
  );
}
