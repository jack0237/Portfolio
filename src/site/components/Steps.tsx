import { Icon } from "./Icon";

// Étapes d'une automatisation (DESIGN.md 6.2) : liste ordonnée de pastilles ; la flèche, décorative,
// suit chaque pastille sauf la dernière, pour qu'aucune ligne repliée ne commence par une flèche.
export function Steps({ steps, label }: { steps: string[]; label: string }) {
  return (
    <ol className="steps" role="list" aria-label={label}>
      {steps.map((step, i) => (
        <li key={step}>
          <span className="pill pill--small">{step}</span>
          {i < steps.length - 1 ? <Icon name="arrowRight" className="steps__arrow" /> : null}
        </li>
      ))}
    </ol>
  );
}
