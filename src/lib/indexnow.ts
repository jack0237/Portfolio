import { INDEXNOW_KEY, SITE_URL } from "@/lib/site";

// Notification IndexNow des pages du blog modifiées (SEO.md 6.8, P2-5), appelée par /api/revalidate après
// chaque écriture de la collection `blogs` (création, mise à jour, suppression : la doc demande aussi de
// soumettre une URL supprimée). Documentation : https://www.indexnow.org/documentation
//   POST https://api.indexnow.org/indexnow
//   Content-Type: application/json; charset=utf-8
//   { "host": "jack0237.com", "key": "<clé>", "keyLocation": "https://jack0237.com/<clé>.txt",
//     "urlList": ["https://jack0237.com/blog", "https://jack0237.com/en/blog", "https://jack0237.com/blog/<id>"] }
// Un seul point d'entrée suffit : api.indexnow.org relaie à Bing, Yandex, Naver, Seznam et Yep. Google n'en
// fait pas partie (il se fie au sitemap).
//
// Article : URL unique /blog/<id>, pas de /en/blog/<id> (SEO.md 2.6, src/app/(fr)/blog/[id]/page.tsx) ;
// soumettre une URL qui répond 404 en permanence n'aurait pas de sens.
// Jamais d'exception ni de nouvel essai (429 compris) : un échec est journalisé en une ligne, sans le corps
// de la réponse, et la revalidation n'en dépend pas. Une écriture = un ping, pas de dé-doublonnage.

export const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";
const TIMEOUT_MS = 3000;

export type IndexNowPayload = { host: string; key: string; keyLocation: string; urlList: string[] };

/** URL absolues à soumettre pour une écriture du blog : les deux listes, plus l'article si son id est connu. */
export function blogUrls(id?: string): string[] {
  const urls = [`${SITE_URL}/blog`, `${SITE_URL}/en/blog`];
  if (id) urls.push(`${SITE_URL}/blog/${encodeURIComponent(id)}`);
  return urls;
}

export function indexNowPayload(urlList: string[]): IndexNowPayload {
  return {
    host: new URL(SITE_URL).host,
    key: INDEXNOW_KEY,
    keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`,
    urlList,
  };
}

/** Envoie un seul POST IndexNow. Ne lève jamais : renvoie le statut HTTP, ou `null` en cas d'échec réseau. */
export async function pingIndexNow(urlList: string[], fetchImpl: typeof fetch = fetch): Promise<number | null> {
  try {
    const res = await fetchImpl(INDEXNOW_ENDPOINT, {
      method: "POST",
      headers: { "content-type": "application/json; charset=utf-8" },
      body: JSON.stringify(indexNowPayload(urlList)),
      signal: AbortSignal.timeout(TIMEOUT_MS),
      cache: "no-store",
    });
    // Corps ignoré (jamais journalisé) : on le libère pour ne pas garder la connexion ouverte.
    await res.body?.cancel().catch(() => {});
    if (res.ok) console.info(`[indexnow] ${res.status}, ${urlList.length} URL soumises`);
    else console.warn(`[indexnow] refusé : HTTP ${res.status}, ${urlList.length} URL non soumises`);
    return res.status;
  } catch (err) {
    const name = err instanceof Error ? err.name : "Error";
    console.warn(`[indexnow] échec : ${name}, ${urlList.length} URL non soumises`);
    return null;
  }
}
