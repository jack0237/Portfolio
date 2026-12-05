"use client";

import { useEffect, useId, useRef, useState } from "react";

type Link = { key: string; label: string; href: string; current: boolean };

type Props = {
  label: string;
  navLabel: string;
  links: Link[];
};

// Menu sous 960 px : motif « disclosure » (bouton aria-expanded + panneau), sans ombre ni animation.
// Le sélecteur FR / EN reste visible dans l'en-tête, le panneau ne liste que les pages.
// Fermeture : Échap (le focus revient au bouton), clic sur un lien, clic à l'extérieur.
export function MobileMenu({ label, navLabel, links }: Props) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div className="menu" ref={rootRef}>
      <button
        ref={buttonRef}
        type="button"
        className="menu__button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((v) => !v)}
      >
        {label}
      </button>
      <nav id={panelId} className="menu__panel" aria-label={navLabel} hidden={!open}>
        <ul role="list">
          {links.map((l) => (
            <li key={l.key}>
              <a
                className="menu__link"
                href={l.href}
                aria-current={l.current ? "page" : undefined}
                onClick={close}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
