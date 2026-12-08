import type { Metadata } from "next";
import AdminLoader from "@/components/Admin/AdminLoader";
import "@/components/legacy.css";
import { getDictionary } from "@/i18n/dictionaries";
import { Logo } from "@/site/components/Logo";

// Admin : noindex, nofollow (SEO 2.2). Non bloqué dans robots.txt pour que Google lise le noindex.
// Rendu client uniquement ; lectures et écritures via l'API (session admin, cookie de api.jack0237.com).
// Socle a minima (DESIGN 8, QA QL-02) : en-tête jaune simple avec le logo (sprite monté par RootDocument) et
// le H1 de la page ; le contenu reste l'interface héritée (Bootstrap, legacy.css) jusqu'à sa refonte.
export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
};

export default function Page() {
  const dict = getDictionary("fr");
  return (
    <>
      <header className="site-header band admin-header">
        <div className="admin-header__inner">
          <Logo href="/" label={dict.nav.logoAria} />
          <h1 className="admin-header__title">Administration</h1>
        </div>
      </header>
      <main id="main" tabIndex={-1} className="legacy admin-root">
        <AdminLoader />
      </main>
    </>
  );
}
