import { getBlogList, getBlogPosts } from "@/lib/api";
import { BlogListPage } from "@/site/blog/BlogListPage";
import { blogMetadata } from "@/site/metadata";

// Liste du blog (lot 4). Lue côté serveur dans l'API, ISR : les articles publiés par n8n apparaissent
// sans rebuild (revalidation à la demande par le tag `blogs`). Articles à URL unique /blog/[id] (SEO 2.6).
export const revalidate = 300;

// `noindex, follow` seulement si l'API confirme qu'aucun article n'est publié ; API en erreur : page laissée
// indexable (AUDIT SEO-01). Même lecture que la page, dédupliquée par Next.js.
export async function generateMetadata() {
  const { posts, ok } = await getBlogList();
  return blogMetadata("en", !ok || posts.length > 0);
}

export default async function Page() {
  return <BlogListPage locale="en" posts={await getBlogPosts()} />;
}
