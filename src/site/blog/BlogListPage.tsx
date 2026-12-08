import { getDictionary } from "@/i18n/dictionaries";
import type { BlogPost } from "@/lib/api";
import type { Locale } from "@/lib/site";
import { Footer } from "@/site/components/Footer";
import { Header } from "@/site/components/Header";
import { Breadcrumbs } from "@/site/components/JsonLd";
import { PostList } from "./PostList";
import "./blog.css";

export const BLOG_ALTERNATES = { fr: "/blog", en: "/en/blog" };

// Liste du blog (DESIGN.md 8, CONTENT.md 8.2 à 8.4) : bande jaune (H1 + phrase), puis tous les articles
// en lignes à filets comme sur l'Accueil (titres en h2), sans image ni pagination. Vide, et API en panne
// au build, donnent la même ligne, vraie dans les deux cas ; en régénération ISR, une API en panne garde
// la version en cache (src/lib/api.ts).
export function BlogListPage({ locale, posts }: { locale: Locale; posts: BlogPost[] }) {
  const dict = getDictionary(locale);
  const b = dict.blog;
  return (
    <>
      <Breadcrumbs locale={locale} name={b.title} path={BLOG_ALTERNATES[locale]} />
      <Header locale={locale} dict={dict} alternates={BLOG_ALTERNATES} current="blog" />
      <main id="main" tabIndex={-1}>
        <section className="band page-band" aria-labelledby="page-title">
          <div className="container">
            <h1 id="page-title" className="text-h1">
              {b.title}
            </h1>
            <p className="page-band__intro text-lead">{b.intro}</p>
          </div>
        </section>
        <div className="container blog-list">
          {posts.length ? (
            <PostList posts={posts} dict={dict} locale={locale} headingLevel={2} />
          ) : (
            <div className="row">
              <p className="text-muted">{b.empty}</p>
            </div>
          )}
        </div>
      </main>
      <Footer locale={locale} dict={dict} alternates={BLOG_ALTERNATES} />
    </>
  );
}
