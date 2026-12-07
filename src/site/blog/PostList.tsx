import type { Dictionary } from "@/i18n/dictionaries";
import { postLocale, type BlogPost } from "@/lib/api";
import type { Locale } from "@/lib/site";
import { formatPostDate, formatReadTime } from "./format";

// Liste à filets des articles (DESIGN 6.5 et 8, CONTENT 2.5 et 8.3), partagée par l'Accueil (3 derniers,
// titres en h3) et la page Blog (tous, titres en h2). Sans image, sans extrait, sans tags : le titre est
// le lien (soulignement jaune), la date à droite au bureau, la durée et la langue de l'article en méta.
export function PostList({
  posts,
  dict,
  locale,
  headingLevel,
}: {
  posts: BlogPost[];
  dict: Dictionary;
  locale: Locale;
  headingLevel: 2 | 3;
}) {
  const b = dict.blog;
  const Heading = headingLevel === 2 ? "h2" : "h3";
  return (
    <ol role="list">
      {posts.map((post) => {
        const date = formatPostDate(post, locale);
        const read = formatReadTime(post.readTime, b.minRead);
        const postLang = postLocale(post);
        const info = [read, postLang !== locale ? b.inLang[postLang] : null].filter(Boolean);
        return (
          <li key={post.id} className="row post">
            <Heading className="post__title">
              <a
                href={`/blog/${encodeURIComponent(post.id)}`}
                lang={postLang}
                aria-label={`${b.readAria} ${post.title}`}
              >
                {post.title}
              </a>
            </Heading>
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
  );
}
