import type { Dictionary } from "@/i18n/dictionaries";

// Stack (DESIGN.md 5.1) : liste de définitions à filets, en texte (question 5 tranchée : pas de logos).
export function StackSection({ dict }: { dict: Dictionary }) {
  const s = dict.home.stack;
  return (
    <section className="section" aria-labelledby="stack-title">
      <div className="container">
        <div className="section__body split">
          <div className="split__head">
            <h2 id="stack-title" className="text-h2">
              {s.title}
            </h2>
            <p className="split__intro text-muted">{s.intro}</p>
          </div>
          <dl className="rows rows--flush split__main">
            {s.groups.map((g) => (
              <div key={g.label} className="row row--def">
                <dt className="label">{g.label}</dt>
                <dd>{g.tools}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
