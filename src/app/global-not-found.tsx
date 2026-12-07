import type { Metadata } from "next";
import "./globals.css";
import { dictionaries } from "@/i18n/dictionaries";
import { fontVariables } from "@/site/fonts";

// 404 globale (plusieurs layouts racines FR / EN) : vraie réponse 404, bilingue,
// à la place de l'ancienne redirection client vers « / » (SEO.md 2.4). Refonte au lot 5.
export const metadata: Metadata = {
  title: "404 | Jack0237",
  description: "Page introuvable. Page not found.",
  robots: { index: false, follow: true },
};

export default function GlobalNotFound() {
  const fr = dictionaries.fr.notFound;
  const en = dictionaries.en.notFound;
  return (
    <html lang="fr" className={fontVariables}>
      <body>
        <main id="main" className="container nf">
          <p className="nf__lead">Erreur 404</p>
          <h1 className="nf__code">{fr.title}</h1>
          <p className="nf__lead">{fr.text}</p>
          <p className="nf__code" lang="en">
            {en.title}
          </p>
          <p className="nf__lead" lang="en">
            {en.text}
          </p>
          <div className="nf__links">
            <a className="btn btn--primary" href="/">
              {fr.back}
            </a>
            <a className="btn" href="/en" lang="en" hrefLang="en">
              {en.back}
            </a>
          </div>
        </main>
      </body>
    </html>
  );
}
