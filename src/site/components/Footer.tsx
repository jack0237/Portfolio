import type { Dictionary } from "@/i18n/dictionaries";
import {
  BUILD_DATE_ISO,
  CONTACT_EMAIL,
  CONTACT_MAILTO,
  SOCIALS,
  cvPath,
  homePath,
  localePath,
  type Locale,
} from "@/lib/site";
import { ContactDialog } from "@/site/contact/ContactDialog";
import { ExternalLink } from "./ExternalLink";
import { LangSwitch, type Alternates } from "./LangSwitch";
import { Logo } from "./Logo";

/** Date réelle du build (next.config.ts), au format long de la langue de la page. */
export function formatBuildDate(locale: Locale) {
  return new Intl.DateTimeFormat(locale === "fr" ? "fr-FR" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Paris",
  }).format(new Date(BUILD_DATE_ISO));
}

// Pied de page global (DESIGN.md 5) : fond encre, focus jaune. Identité (logo sur encre : J jaune, mot papier),
// pages, profils, CV, puis date de mise à jour et langue. Sous 960 px : identité pleine largeur, deux colonnes.
// Le pied de page, présent sur chaque page du site et porteur lui-même d'un lien « Contact », monte aussi la
// popup de contact (une fois par page) ; le lien garde la section Contact de l'Accueil comme repli sans JavaScript.
export function Footer({
  locale,
  dict,
  alternates,
}: {
  locale: Locale;
  dict: Dictionary;
  alternates: Alternates;
}) {
  const f = dict.footer;
  const pages: { label: string; href: string; contact?: boolean }[] = [
    { label: dict.nav.projects, href: localePath(locale, "/projects") },
    { label: dict.nav.resume, href: localePath(locale, "/resume") },
    { label: dict.nav.blog, href: localePath(locale, "/blog") },
    { label: dict.nav.contact, href: `${homePath(locale)}#contact`, contact: true },
  ];

  return (
    <>
      <footer className="site-footer">
        <div className="container">
          <div className="site-footer__grid">
            <div className="site-footer__id">
              <Logo href={homePath(locale)} label={dict.nav.logoAria} onInk />
              <p className="site-footer__role">{f.role}</p>
            </div>
            <nav aria-label={f.pages}>
              <p className="site-footer__title">{f.pages}</p>
              <ul role="list">
                {pages.map((p) => (
                  <li key={p.href}>
                    <a href={p.href} data-contact={p.contact ? "" : undefined}>
                      {p.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div>
              <p className="site-footer__title">{f.profiles}</p>
              <ul role="list">
                {SOCIALS.map((s) => (
                  <li key={s.key}>
                    <ExternalLink href={s.href} newTab={dict.newTab}>
                      {s.label}
                    </ExternalLink>
                  </li>
                ))}
                <li>
                  {/* Coupure permise avant « @ » sur les écrans les plus étroits (moins de 360 px). */}
                  <a href={CONTACT_MAILTO}>
                    {CONTACT_EMAIL.split("@")[0]}
                    <wbr />@{CONTACT_EMAIL.split("@")[1]}
                  </a>
                </li>
              </ul>
            </div>
            <div className="site-footer__cv">
              <p className="site-footer__title">{f.cvTitle}</p>
              <a href={cvPath(locale)} download>
                {f.cv}
              </a>
            </div>
          </div>

          <div className="site-footer__bottom">
            <p>
              {f.updated} <time dateTime={BUILD_DATE_ISO.slice(0, 10)}>{formatBuildDate(locale)}</time>
            </p>
            <LangSwitch locale={locale} alternates={alternates} groupLabel={dict.lang.group} />
          </div>
        </div>
      </footer>
      <ContactDialog locale={locale} t={dict.contactDialog} />
    </>
  );
}
