import type { Dictionary } from "@/i18n/dictionaries";
import { homePath, localePath, type Locale } from "@/lib/site";
import { LangSwitch, type Alternates } from "./LangSwitch";
import { MobileMenu } from "./MobileMenu";

export type NavKey = "projects" | "resume" | "blog" | "contact";

type Props = {
  locale: Locale;
  dict: Dictionary;
  alternates: Alternates;
  current?: NavKey;
};

// En-tête global (DESIGN.md 5, composants globaux) : non collant, rendu serveur.
// Seul le menu mobile (sous 960 px) est un composant client.
export function Header({ locale, dict, alternates, current }: Props) {
  const home = homePath(locale);
  const links = [
    { key: "projects", label: dict.nav.projects, href: localePath(locale, "/projects") },
    { key: "resume", label: dict.nav.resume, href: localePath(locale, "/resume") },
    { key: "blog", label: dict.nav.blog, href: localePath(locale, "/blog") },
    { key: "contact", label: dict.nav.contact, href: `${home}#contact` },
  ].map((l) => ({ ...l, current: current === l.key }));

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a className="brand" href={home} aria-label={dict.nav.logoAria}>
          Jack0237
        </a>
        <nav className="site-nav" aria-label={dict.nav.label}>
          <ul role="list">
            {links.map((l) => (
              <li key={l.key}>
                <a className="nav-link" href={l.href} aria-current={l.current ? "page" : undefined}>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="site-header__end">
          <div className="site-header__lang">
            <LangSwitch locale={locale} alternates={alternates} groupLabel={dict.lang.group} />
          </div>
          <MobileMenu
            label={dict.nav.menu}
            navLabel={dict.nav.label}
            links={links}
            other={{ label: dict.lang.other, lang: dict.lang.otherLang, href: alternates[dict.lang.otherLang] }}
          />
        </div>
      </div>
    </header>
  );
}
