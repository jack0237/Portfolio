import type { Dictionary } from "@/i18n/dictionaries";
import type { BlogPost } from "@/lib/api";
import { localePath, type Locale } from "@/lib/site";

function formatDate(post: BlogPost, locale: Locale) {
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
  return post.date ? { iso: undefined, label: post.date } : null;
}

/** « 5 min de lecture » : nombre extrait de la valeur de l'API (nombre ou texte du type « 05 MIN READ »). */
function formatReadTime(value: BlogPost["readTime"], suffix: string) {
  if (value === undefined) return null;
  const match = String(value).match(/\d+/);
  return match ? `${Number(match[0])} ${suffix}` : null;
}

// Blog (DESIGN.md 5.1) : 3 derniers articles en lignes, sans image. Le titre est le lien.
// Vide et API en erreur au premier rendu donnent le même message, vrai dans les deux cas.
export function BlogSection({ dict, locale, posts }: { dict: Dictionary; locale: Locale; posts: BlogPost[] }) {
  const b = dict.home.blog;
  const blogHref = localePath(locale, "/blog");

  return (
    <section className="section" aria-labelledby="blog-title">
      <div className="container">
        <div className="section__body">
          <div className="section__head">
            <h2 id="blog-title" className="text-h2">
              {b.title}
            </h2>
            {posts.length ? (
              <a className="link-strong" href={blogHref}>
                {b.all}
              </a>
            ) : null}
          </div>
          {posts.length ? (
            <ol className="rows" role="list">
              {posts.map((post) => {
                const date = formatDate(post, locale);
                const read = formatReadTime(post.readTime, b.minRead);
                const postLang: Locale = post.lang === "fr" ? "fr" : "en";
                const info = [read, postLang !== locale ? b.inLang[postLang] : null].filter(Boolean);
                return (
                  <li key={post.id} className="row post">
                    <h3 className="text-h3 post__title">
                      <a
                        href={`/blog/${encodeURIComponent(post.id)}`}
                        lang={postLang}
                        aria-label={`${b.readAria} ${post.title}`}
                      >
                        {post.title}
                      </a>
                    </h3>
                    <p className="text-small text-muted post__meta">
                      {date ? (
                        <time className="post__date" dateTime={date.iso}>
                          {date.label}
                        </time>
                      ) : null}
                      {date && info.length ? (
                        <span className="post__sep" aria-hidden="true">
                          {" · "}
                        </span>
                      ) : null}
                      {info.join(" · ")}
                    </p>
                  </li>
                );
              })}
            </ol>
          ) : (
            <div className="rows">
              <div className="row">
                <p>{b.empty}</p>
                <p>
                  <a href={blogHref}>{b.emptyLink}</a>
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
