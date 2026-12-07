import type { ReactNode } from "react";
import { Icon } from "./Icon";

// Lien externe (DESIGN.md 2.5) : nouvel onglet, suffixe « ↗ » décoratif,
// dessiné en SVG (voir Icon.tsx), « (nouvel onglet) » ajouté au nom accessible sans masquer le texte visible.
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
      <Icon name="arrowUpRight" className="ext" />
      <span className="sr-only"> ({newTab})</span>
    </a>
  );
}
