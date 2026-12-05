import type { Dictionary } from "@/i18n/dictionaries";

// Automatisations n8n / IA (DESIGN.md 5.1, variante « texte ») : trois lignes à filets.
// La ligne d'étapes est une liste ordonnée ; ses flèches sont décoratives.
export function Automations({ dict }: { dict: Dictionary }) {
  const a = dict.home.projects.automations;
  return (
    <div className="automations">
      <h3 className="text-h3">{a.title}</h3>
      <ul className="rows" role="list">
        {a.items.map((item) => (
          <li key={item.id} className="row">
            <div className="row__aside">
              <h4 className="text-h3 row__title">{item.name}</h4>
              <p className="text-small text-muted">
                <span className="sr-only">{a.stackLabel} </span>
                {item.stack}
              </p>
            </div>
            <div className="row__main">
              <p>{item.description}</p>
              {item.note ? <p className="text-small text-muted">{item.note}</p> : null}
              <ol className="steps text-small text-muted" role="list" aria-label={item.diagramLabel}>
                {item.steps.map((step, i) => (
                  <li key={step}>
                    {i > 0 ? (
                      <span className="steps__arrow" aria-hidden="true">
                        →
                      </span>
                    ) : null}
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
