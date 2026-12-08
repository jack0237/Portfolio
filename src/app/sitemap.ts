import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { getBlogList, postUpdatedISO } from "@/lib/api";
import { CONTENT_UPDATED, SITE_URL } from "@/lib/site";

// Sitemap rendu à la demande, jamais au build (AUDIT SEO-01) : un déploiement pendant une panne de l'API ne peut
// pas figer un sitemap sans le blog ni ses articles, et le build Vercel ne dépend pas de l'API. La lecture de
// l'API reste en cache 300 s (fetch ISR, tag `blogs`) : les articles publiés par n8n y entrent sans rebuild, et
// une revalidation qui échoue garde la dernière liste lue. API en erreur sans liste en cache : réponse 500,
// Google garde alors le sitemap qu'il a déjà lu et réessaie ; il ne reçoit jamais une liste amputée.

/** La plus récente de plusieurs dates (AAAA-MM-JJ ou ISO) ; les dates absentes ou invalides sont ignorées. */
function latest(...dates: Array<string | undefined>): Date | undefined {
  const times = dates.map((d) => (d ? Date.parse(d) : NaN)).filter(Number.isFinite);
  return times.length ? new Date(Math.max(...times)) : undefined;
}

type Pair = {
  fr: string;
  en: string;
  lastModified?: Date;
  priority: { fr: number; en: number };
  changeFrequency: "weekly" | "monthly";
};

// Pages FR / EN avec alternates réciproques + x-default ; articles à URL unique ; /admin exclu.
// `lastmod` = dernière modification réelle du contenu (CONTENT_UPDATED de src/lib/site.ts, dates des articles),
// jamais la date du build (SEO.md 6.2, P1-5). Priorités écrites en dixièmes exacts (plus de 0.7000000000000001).
// Blog vide = `noindex` (blogMetadata) : /blog et /en/blog n'entrent ici qu'avec le premier article, et toujours
// ensemble, pour que leurs hreflang restent réciproques.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  const { posts, ok } = await getBlogList();
  // En production, `readList` lève déjà sur erreur ; `ok: false` n'arrive qu'en dev : même règle, pas de liste vide.
  if (!ok) throw new Error("[sitemap] API du blog en erreur : sitemap non publié plutôt qu'amputé");
  const lastPost = latest(...posts.map(postUpdatedISO))?.toISOString();

  const pairs: Pair[] = [
    // L'Accueil affiche les trois derniers articles : un nouvel article change aussi son contenu.
    {
      fr: "/",
      en: "/en",
      lastModified: latest(CONTENT_UPDATED.home, lastPost),
      priority: { fr: 1, en: 0.9 },
      changeFrequency: "weekly",
    },
    {
      fr: "/projects",
      en: "/en/projects",
      lastModified: latest(CONTENT_UPDATED.projects),
      priority: { fr: 0.8, en: 0.7 },
      changeFrequency: "monthly",
    },
    {
      fr: "/resume",
      en: "/en/resume",
      lastModified: latest(CONTENT_UPDATED.resume),
      priority: { fr: 0.7, en: 0.6 },
      changeFrequency: "monthly",
    },
  ];
  if (posts.length) {
    pairs.push({
      fr: "/blog",
      en: "/en/blog",
      lastModified: latest(CONTENT_UPDATED.blog, lastPost),
      priority: { fr: 0.7, en: 0.6 },
      changeFrequency: "weekly",
    });
  }

  const pages: MetadataRoute.Sitemap = pairs.flatMap(({ fr, en, lastModified, priority, changeFrequency }) => {
    const languages = { fr: `${SITE_URL}${fr}`, en: `${SITE_URL}${en}`, "x-default": `${SITE_URL}${fr}` };
    return [
      { url: `${SITE_URL}${fr}`, lastModified, changeFrequency, priority: priority.fr, alternates: { languages } },
      { url: `${SITE_URL}${en}`, lastModified, changeFrequency, priority: priority.en, alternates: { languages } },
    ];
  });

  // Articles : date de mise à jour (`updatedAt`), sinon de publication ; sans date connue, pas de `lastmod`.
  const articles: MetadataRoute.Sitemap = posts.map((p) => ({
    url: `${SITE_URL}/blog/${encodeURIComponent(p.id)}`,
    lastModified: latest(postUpdatedISO(p)),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...pages, ...articles];
}
