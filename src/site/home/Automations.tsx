import type { Dictionary } from "@/i18n/dictionaries";
import { Icon } from "@/site/components/Icon";

// Automatisations n8n / IA (DESIGN.md 6.2) : trois lignes à filets 4/8. Les étapes sont une liste
// ordonnée de pastilles ; la flèche, décorative, suit chaque pastille sauf la dernière, pour
// qu'aucune ligne repliée ne commence par une flèche.
export function Automations({ dict }: { dict: Dictionary }) {
  const a = dict.home.projects.automations;
  return (
    <div className="automations">
      <h3 className="text-h3 automations__title">{a.title}</h3>
      <ul role="list">
        {a.items.map((item) => (
          <li key={item.id} className="row">
            <div className="row__aside">
              <h4 className="text-h4">{item.name}</h4>
              <p className="text-small text-muted">
                <span className="sr-only">{a.stackLabel} </span>
                {item.stack}
              </p>
            </div>
            <div className="row__main">
              <p>{item.description}</p>
              {item.note ? <p className="text-small text-muted">{item.note}</p> : null}
              <ol className="steps" role="list" aria-label={item.diagramLabel}>
                {item.steps.map((step, i) => (
                  <li key={step}>
                    <span className="pill pill--small">{step}</span>
                    {i < item.steps.length - 1 ? <Icon name="arrowRight" className="steps__arrow" /> : null}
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
