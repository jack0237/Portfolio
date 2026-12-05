import type { Dictionary } from "@/i18n/dictionaries";
import {
  BUILD_DATE_ISO,
  CONTACT_EMAIL,
  CONTACT_MAILTO,
  CV_PATH,
  SOCIALS,
  homePath,
  localePath,
  type Locale,
} from "@/lib/site";
import { ExternalLink } from "./ExternalLink";
import { LangSwitch, type Alternates } from "./LangSwitch";

/** Date réelle du build (next.config.ts), au format long de la langue de la page. */
export function formatBuildDate(locale: Locale) {
  return new Intl.DateTimeFormat(locale === "fr" ? "fr-FR" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/Paris",
  }).format(new Date(BUILD_DATE_ISO));
}

// Pied de page global (DESIGN.md 5, composants globaux) : identité, pages, profils, CV,
// puis date de mise à jour et langue. Colonnes empilées sur mobile, dans le même ordre.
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
  const pages = [
    { label: dict.nav.projects, href: localePath(locale, "/projects") },
    { label: dict.nav.resume, href: localePath(locale, "/resume") },
    { label: dict.nav.blog, href: localePath(locale, "/blog") },
    { label: dict.nav.contact, href: `${homePath(locale)}#contact` },
  ];

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div>
            <p className="site-footer__title">Jack0237</p>
            <p className="site-footer__role">{f.role}</p>
          </div>
          <nav aria-label={f.pages}>
            <p className="site-footer__title">{f.pages}</p>
            <ul role="list">
              {pages.map((p) => (
                <li key={p.href}>
                  <a href={p.href}>{p.label}</a>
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
                <a href={CONTACT_MAILTO}>{CONTACT_EMAIL}</a>
              </li>
            </ul>
          </div>
          <div>
            <p className="site-footer__title">{f.cvTitle}</p>
            <a href={CV_PATH} download>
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
  );
}
