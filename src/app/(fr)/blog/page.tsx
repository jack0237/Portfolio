import { getBlogPosts } from "@/lib/api";
import { BlogListPage } from "@/site/blog/BlogListPage";
import { blogMetadata } from "@/site/metadata";

// Liste du blog (lot 4). Lue côté serveur dans l'API, ISR : les articles publiés par n8n apparaissent
// sans rebuild (revalidation à la demande par le tag `blogs`). Articles à URL unique /blog/[id] (SEO 2.6).
export const revalidate = 300;
export const metadata = blogMetadata("fr");

export default async function Page() {
  return <BlogListPage locale="fr" posts={await getBlogPosts()} />;
}
