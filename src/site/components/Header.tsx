import type { Dictionary } from "@/i18n/dictionaries";
import { homePath, localePath, type Locale } from "@/lib/site";
import { LangSwitch, type Alternates } from "./LangSwitch";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";

export type NavKey = "projects" | "resume" | "blog";

type Props = {
  locale: Locale;
  dict: Dictionary;
  alternates: Alternates;
  current?: NavKey;
};

// En-tête global (DESIGN.md 5) : dans la bande jaune qui ouvre chaque page, non collant, rendu serveur.
// Sélecteur de langue toujours visible ; seul le menu mobile (sous 960 px) est un composant client.
// Contact a quitté la navigation le 2026-12-06 : la popup de contact s'ouvre depuis le hero, les Services,
// la section Contact de l'Accueil et le pied de page (DESIGN.md 5).
export function Header({ locale, dict, alternates, current }: Props) {
  const home = homePath(locale);
  const links = [
    { key: "projects", label: dict.nav.projects, href: localePath(locale, "/projects") },
    { key: "resume", label: dict.nav.resume, href: localePath(locale, "/resume") },
    { key: "blog", label: dict.nav.blog, href: localePath(locale, "/blog") },
  ].map((l) => ({ ...l, current: current === l.key }));

  return (
    <header className="site-header band">
      <div className="container site-header__inner">
        <Logo href={home} label={dict.nav.logoAria} narrowSymbol />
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
          <LangSwitch locale={locale} alternates={alternates} groupLabel={dict.lang.group} />
          <MobileMenu label={dict.nav.menu} navLabel={dict.nav.label} links={links} />
        </div>
      </div>
    </header>
  );
}
