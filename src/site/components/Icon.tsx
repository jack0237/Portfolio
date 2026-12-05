// Icônes Lucide (ISC), trait 1,5 px, currentColor (DESIGN.md 6, asset n° 7).
// « download » : bouton du CV (20 px). Les flèches remplacent les caractères « ↗ » et « → » :
// absents du sous-ensemble latin de Mona Sans, ils forçaient une recherche de police système
// coûteuse à la première mise en page (finding QA A-01). Elles suivent la taille du texte.
const PATHS = {
  download: "M12 15V3M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5",
  arrowUpRight: "M7 7h10v10M7 17 17 7",
  arrowRight: "M5 12h14M12 5l7 7-7 7",
} as const;

export type IconName = keyof typeof PATHS;

export function Icon({ name, className = "icon" }: { name: IconName; className?: string }) {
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
