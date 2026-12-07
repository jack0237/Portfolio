import type { Dictionary } from "@/i18n/dictionaries";
import { localePath, type Locale } from "@/lib/site";
import { Automations } from "./Automations";
import { RelanceoCard } from "./RelanceoCard";

// Projets (DESIGN.md 6.1 et 6.2) : le titre prolonge la bande jaune du hero, la carte Relanceo
// la chevauche de --overlap, puis les 3 automatisations en lignes sur papier.
export function ProjectsSection({ dict, locale, id }: { dict: Dictionary; locale: Locale; id: string }) {
  const p = dict.home.projects;
  return (
    <section id={id} className="projects" aria-labelledby="projects-title">
      <div className="band projects__band">
        <div className="container section__head projects__head">
          <h2 id="projects-title" className="text-h2">
            {p.title}
          </h2>
          <a className="link-strong" href={localePath(locale, "/projects")}>
            {p.all}
          </a>
        </div>
      </div>
      <div className="container">
        <RelanceoCard dict={dict} />
        <Automations dict={dict} />
      </div>
    </section>
  );
}
