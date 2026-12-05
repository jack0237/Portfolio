import type { Dictionary } from "@/i18n/dictionaries";

// Stack (DESIGN.md 6.4) : seule section encre de la page. Liste de définitions à filets, en texte
// (pas de logos) : libellé jaune, outils en papier.
export function StackSection({ dict }: { dict: Dictionary }) {
  const s = dict.home.stack;
  return (
    <section className="section section--ink" aria-labelledby="stack-title">
      <div className="container split">
        <div className="split__head">
          <h2 id="stack-title" className="text-h2">
            {s.title}
          </h2>
          <p className="split__intro text-muted">{s.intro}</p>
        </div>
        <dl>
          {s.groups.map((g) => (
            <div key={g.label} className="row row--tight row--def">
              <dt className="label stack__label">{g.label}</dt>
              <dd className="stack__tools">{g.tools}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
