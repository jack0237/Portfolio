import type { BlogPost } from "@/lib/api";
import type { Locale } from "@/lib/site";

/**
 * Date d'un article dans la langue de la page (CONTENT 2.5) : jour numérique, mois court, année,
 * heure de Paris. Sans horodatage exploitable, la chaîne `date` de l'API telle quelle (« 26 MAY 2026 »).
 */
export function formatPostDate(post: BlogPost, locale: Locale): { iso?: string; label: string } | null {
  if (post.timestamp) {
    const d = new Date(post.timestamp);
    return {
      iso: d.toISOString().slice(0, 10),
      label: new Intl.DateTimeFormat(locale === "fr" ? "fr-FR" : "en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
        timeZone: "Europe/Paris",
      }).format(d),
    };
  }
  return post.date ? { label: post.date } : null;
}

/** « 5 min de lecture » : nombre extrait de la valeur de l'API (nombre ou texte du type « 05 MIN READ »). */
export function formatReadTime(value: BlogPost["readTime"], suffix: string): string | null {
  if (value === undefined) return null;
  const match = String(value).match(/\d+/);
  return match ? `${Number(match[0])} ${suffix}` : null;
}
