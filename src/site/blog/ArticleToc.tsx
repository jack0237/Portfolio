"use client";

import { useEffect, useState } from "react";
import type { ArticleHeading } from "./ArticleBody";

// Sommaire de l'article (colonne de droite, bureau seulement) : liens vers les h2 du corps. La section en
// cours de lecture est marquée `aria-current="location"` (filet jaune) : le dernier intertitre passé sous
// le haut de la fenêtre, recalculé au défilement (une fois par image).
// `itemsLang` : langue de l'article, posée sur la liste (les intertitres), le titre suivant celle du cadre.
export function ArticleToc({
  headings,
  title,
  itemsLang,
}: {
  headings: ArticleHeading[];
  title: string;
  itemsLang?: string;
}) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const targets = headings
      .map((h) => document.getElementById(h.id))
      .filter((el): el is HTMLElement => el !== null);
    if (!targets.length) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const limit = window.innerHeight * 0.3;
      let current: string | null = null;
      for (const el of targets) {
        if (el.getBoundingClientRect().top <= limit) current = el.id;
        else break;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [headings]);

  return (
    <nav className="article-aside__block article-toc" aria-labelledby="article-toc-title">
      <h2 id="article-toc-title" className="article-aside__title">
        {title}
      </h2>
      <ol role="list" className="article-toc__list" lang={itemsLang}>
        {headings.map((h) => (
          <li key={h.id}>
            <a href={`#${h.id}`} aria-current={active === h.id ? "location" : undefined}>
              {h.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
