"use client";

import { useEffect, useState } from "react";

// Copie l'URL canonique de l'article. Le libellé passe à « Lien copié » deux secondes, annoncé par la
// région `aria-live` ; si le presse-papiers est refusé, le bouton ne change pas.
export function CopyLinkButton({ url, label, done }: { url: string; label: string; done: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  return (
    <button
      type="button"
      className="link-strong article-aside__copy"
      onClick={() => {
        navigator.clipboard?.writeText(url).then(
          () => setCopied(true),
          () => {},
        );
      }}
    >
      <span aria-live="polite">{copied ? done : label}</span>
    </button>
  );
}
