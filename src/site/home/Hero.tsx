import type { Dictionary } from "@/i18n/dictionaries";
import { CONTACT_EMAIL, CONTACT_MAILTO, SOCIALS } from "@/lib/site";
import { ExternalLink } from "@/site/components/ExternalLink";

// Hero (DESIGN.md 6.1), dans la bande jaune : disponibilité en pastille encre, nom (seul H1 du site),
// métier, phrase de valeur, deux boutons, profils. Pas de visuel : la capture de Relanceo, juste dessous,
// est l'image du premier écran.
export function Hero({ dict, ids }: { dict: Dictionary; ids: { projects: string; contact: string } }) {
  const h = dict.home.hero;
  return (
    <section className="hero band" aria-labelledby="hero-title">
      <div className="container">
        <p className="pill pill--ink">{h.availability}</p>
        <h1 id="hero-title" className="hero__name">
          {h.name}
        </h1>
        <p className="hero__title">{h.title}</p>
        <p className="hero__value text-lead">{h.value}</p>
        <div className="actions hero__actions">
          <a className="btn btn--primary" href={`#${ids.projects}`}>
            {h.ctaProjects}
          </a>
          {/* Ouvre la popup de contact (data-contact) ; repli sans JavaScript : la section Contact. */}
          <a className="btn" href={`#${ids.contact}`} data-contact="">
            {h.ctaContact}
          </a>
        </div>
        <ul className="inline-links hero__profiles" role="list" aria-label={h.profilesLabel}>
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
    </section>
  );
}
