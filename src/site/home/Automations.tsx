import type { Dictionary } from "@/i18n/dictionaries";
import { Steps } from "@/site/components/Steps";

// Automatisations n8n / IA (DESIGN.md 6.2) : trois lignes à filets 4/8, étapes en pastilles (Steps).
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
              <Steps steps={item.steps} label={item.diagramLabel} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
