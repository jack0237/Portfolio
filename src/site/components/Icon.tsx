// Icônes Lucide (ISC), trait 1,5 px, currentColor (DESIGN.md 6, asset n° 7).
// Les flèches remplacent les caractères « ↗ », « → » et « ↓ » (bouton du CV) :
// absents du sous-ensemble latin de Mona Sans, ils forçaient une recherche de police système
// coûteuse à la première mise en page (finding QA A-01). Elles suivent la taille du texte.
const PATHS = {
  arrowUpRight: "M7 7h10v10M7 17 17 7",
  arrowRight: "M5 12h14M12 5l7 7-7 7",
  arrowDown: "M12 5v14M19 12l-7 7-7-7",
  // Croix (Lucide « x ») du bouton Fermer de la popup de contact.
  close: "M18 6 6 18M6 6l12 12",
} as const;

export type IconName = keyof typeof PATHS;

export function Icon({ name, className }: { name: IconName; className: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d={PATHS[name]} />
    </svg>
  );
}
