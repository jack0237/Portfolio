import type { ReactNode } from "react";

// Lien externe (DESIGN.md 2.5) : nouvel onglet, suffixe « ↗ » décoratif,
// « (nouvel onglet) » ajouté au nom accessible sans masquer le texte visible.
export function ExternalLink({
  href,
  newTab,
  className,
  children,
}: {
  href: string;
  newTab: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener">
      {children}
      <span className="ext" aria-hidden="true">
        ↗
      </span>
      <span className="sr-only"> ({newTab})</span>
    </a>
  );
}
