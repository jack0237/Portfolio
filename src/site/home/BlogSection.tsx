import type { Dictionary } from "@/i18n/dictionaries";
import type { BlogPost } from "@/lib/api";
import { localePath, type Locale } from "@/lib/site";
import { PostList } from "@/site/blog/PostList";

// Blog (DESIGN.md 6.5) : 3 derniers articles en lignes à filets, sans image (liste partagée avec la page
// Blog). Vide et API en erreur au premier rendu donnent la même ligne, vraie dans les deux cas ; le lien
// « Tout le blog » de l'en-tête suffit.
export function BlogSection({ dict, locale, posts }: { dict: Dictionary; locale: Locale; posts: BlogPost[] }) {
  const b = dict.home.blog;
  const blogHref = localePath(locale, "/blog");

  return (
    <section className="section" aria-labelledby="blog-title">
      <div className="container">
        <div className="section__head">
          <h2 id="blog-title" className="text-h2">
            {b.title}
          </h2>
          <a className="link-strong" href={blogHref}>
            {b.all}
          </a>
        </div>
        {posts.length ? (
          <PostList posts={posts} dict={dict} locale={locale} headingLevel={3} />
        ) : (
          <div className="row">
            <p className="text-muted">{b.empty}</p>
          </div>
        )}
      </div>
    </section>
  );
}
