import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import { blogCoverUrl, getBlogPost, postDateISO, postLocale, type BlogPost as Post } from "@/lib/api";
import { SITE_URL } from "@/lib/site";
import { ArticlePage } from "@/site/blog/ArticlePage";
import { JsonLd } from "@/site/components/JsonLd";

// Article : URL unique /blog/[id] (pas de /en/blog/[id], SEO 2.6), rendu serveur depuis l'API
// (api.jack0237.com), ISR 300 s + revalidation à la demande (tags `blogs`, `blog-<id>`),
// vraie 404 pour un identifiant inconnu (404 générique du groupe, refaite au lot 5).
// Cadre en français (groupe de routes `(fr)`) ; langue de l'article : `lang`, sinon français.
export const revalidate = 300;

// Aucun article prérendu au build : chacun est rendu à la première visite puis mis en cache (ISR).
export async function generateStaticParams() {
  return [];
}

type Props = { params: Promise<{ id: string }> };

const loadPost = cache(async (id: string) => getBlogPost(id));

/** Image de partage : couverture de l'article si c'est une vraie image, sinon l'image de partage du site. */
function shareImage(post: Post): { url: string; width?: number; height?: number } {
  const cover = blogCoverUrl(post.image);
  return cover ? { url: cover } : { url: `/og/og-home-${postLocale(post)}.png`, width: 1200, height: 630 };
}

/**
 * Début du texte courant sans Markdown, coupé proprement vers 155 caractères (SEO 2.2). Les lignes de titre
 * (`#`…) et les tableaux sont écartés : sinon un intertitre se colle à la phrase suivante (QA Q4-01).
 */
function describe(markdown: string | undefined): string | undefined {
  if (!markdown) return undefined;
  const text = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/^\s{0,3}(#{1,6}\s.*|\|.*)$/gm, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/[#>*_`~|]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (text.length <= 155) return text || undefined;
  const cut = text.slice(0, 155);
  return `${cut.slice(0, cut.lastIndexOf(" ") > 100 ? cut.lastIndexOf(" ") : 155).trim()}…`;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const post = await loadPost(id);
  if (!post) return { title: "404", robots: { index: false, follow: true } };
  const url = `/blog/${encodeURIComponent(post.id)}`;
  const description = describe(post.content);
  const published = postDateISO(post);
  const image = shareImage(post);
  return {
    title: post.title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      siteName: "Jack0237",
      title: post.title,
      description,
      publishedTime: published,
      authors: [`${SITE_URL}/`],
      tags: post.tags,
      locale: postLocale(post) === "fr" ? "fr_FR" : "en_US",
      images: [{ ...image, alt: post.title }],
    },
    twitter: {
      card: "summary_large_image",
      creator: "@Jason_0237",
      title: post.title,
      description,
      images: [image.url],
    },
  };
}

export default async function Page({ params }: Props) {
  const { id } = await params;
  const post = await loadPost(id);
  if (!post) notFound();

  const url = `${SITE_URL}/blog/${encodeURIComponent(post.id)}`;
  const published = postDateISO(post);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    ...(published ? { datePublished: published } : {}),
    author: { "@id": `${SITE_URL}/#person` },
    publisher: { "@id": `${SITE_URL}/#person` },
    image: new URL(shareImage(post).url, SITE_URL).toString(),
    inLanguage: postLocale(post),
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    ...(post.tags?.length ? { keywords: post.tags.map((t) => t.replace(/^#/, "")).join(", ") } : {}),
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <ArticlePage locale="fr" post={post} />
    </>
  );
}
