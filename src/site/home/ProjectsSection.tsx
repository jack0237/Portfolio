import type { Dictionary } from "@/i18n/dictionaries";
import { localePath, type Locale } from "@/lib/site";
import { Automations } from "./Automations";
import { RelanceoCard } from "./RelanceoCard";

// Projets (DESIGN.md 5.1) : Relanceo en carte avec sa capture réelle, puis les 3 automatisations en lignes.
export function ProjectsSection({ dict, locale, id }: { dict: Dictionary; locale: Locale; id: string }) {
  const p = dict.home.projects;
  return (
    <section id={id} className="section" aria-labelledby="projects-title">
      <div className="container">
        <div className="section__body">
          <div className="section__head">
            <h2 id="projects-title" className="text-h2">
              {p.title}
            </h2>
            <a className="link-strong" href={localePath(locale, "/projects")}>
              {p.all}
            </a>
          </div>
          <RelanceoCard dict={dict} />
          <Automations dict={dict} />
        </div>
      </div>
    </section>
  );
}
