import type { Locale } from "@/lib/site";

export type Alternates = Record<Locale, string>;

const OPTIONS: { locale: Locale; text: string; aria: string }[] = [
  { locale: "fr", text: "FR", aria: "FR, version française" },
  { locale: "en", text: "EN", aria: "EN, English version" },
];

// Liens réels vers la version traduite (pas un état JS). Le nom accessible commence par le texte
// visible (WCAG 2.5.3) et reste écrit dans la langue cible.
export function LangSwitch({
  locale,
  alternates,
  groupLabel,
}: {
  locale: Locale;
  alternates: Alternates;
  groupLabel: string;
}) {
  return (
    <div className="lang" role="group" aria-label={groupLabel}>
      {OPTIONS.map((o) => (
        <a
          key={o.locale}
          href={alternates[o.locale]}
          hrefLang={o.locale}
          lang={o.locale}
          aria-label={o.aria}
          aria-current={locale === o.locale ? "true" : undefined}
        >
          {o.text}
        </a>
      ))}
    </div>
  );
}
