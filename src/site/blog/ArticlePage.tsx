import Image from "next/image";
import { getDictionary } from "@/i18n/dictionaries";
import { blogCoverUrl, postLocale, type BlogPost } from "@/lib/api";
import { SITE_URL, localePath, type Locale } from "@/lib/site";
import { ExternalLink } from "@/site/components/ExternalLink";
import { Footer } from "@/site/components/Footer";
import { Header } from "@/site/components/Header";
import { renderArticle } from "./ArticleBody";
import { ArticleToc } from "./ArticleToc";
import { BLOG_ALTERNATES } from "./BlogListPage";
import { CopyLinkButton } from "./CopyLinkButton";
import { formatPostDate, formatReadTime } from "./format";
import "./blog.css";

/** Ancre de la ligne « Blog automatique » de la page Projets (procédé de publication). */
const PROCESS_ANCHOR = "#automation-blog";

// Article (DESIGN.md 8, CONTENT.md 8.5) : bande jaune courte (lien « ← Tout le blog », H1 en taille h2,
// méta date · durée · langue), corps sur papier en colonne de 680 px, note de production en fin d'article.
// URL unique /blog/[id] : le cadre (en-tête, pied, libellés) est dans la langue du groupe de routes,
// `lang` de l'article posé sur <article> ; les libellés du cadre reprennent la langue du cadre.
// « eyebrow » non affiché (BRIEF lot 4) ; couverture seulement si c'est une vraie image.
// Colonne de droite au bureau (2026-12-14) : sommaire (h2 du corps), thèmes (tags), partage (LinkedIn, X,
// copier le lien) et 3 autres articles. Sur mobile, elle passe sous l'article et le sommaire est masqué.
// Lien de retour sans aria-label : « Retour à la liste du blog » (CONTENT 8.5) ne contient pas le texte
// visible « Tout le blog » (WCAG 2.5.3, règle axe label-content-name-mismatch) ; le texte visible suffit.
export function ArticlePage({
  locale,
  post,
  related = [],
}: {
  locale: Locale;
  post: BlogPost;
  related?: BlogPost[];
}) {
  const dict = getDictionary(locale);
  const b = dict.blog;
  const postLang = postLocale(post);
  /** `lang` des libellés du cadre, seulement s'il diffère de celui de l'article */
  const frameLang = postLang !== locale ? locale : undefined;
  const listHref = localePath(locale, "/blog");
  const date = formatPostDate(post, locale);
  const meta = [
    formatReadTime(post.readTime, b.minRead),
    postLang !== locale ? b.inLang[postLang] : null,
  ].filter(Boolean);
  const cover = blogCoverUrl(post.image);
  const { body, headings } = renderArticle(post.content ?? "", post.title);
  const a = b.aside;
  const url = `${SITE_URL}/blog/${encodeURIComponent(post.id)}`;
  const tags = (post.tags ?? [])
    .map((t) => t.replace(/^#/, "").trim())
    .filter(Boolean);
  const others = related.filter((p) => p.id !== post.id).slice(0, 3);
  const share = [
    {
      name: "LinkedIn",
      href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
    },
    {
      name: "X",
      href: `https://x.com/intent/post?url=${encodeURIComponent(url)}&text=${encodeURIComponent(post.title)}`,
    },
  ];

  return (
    <>
      <Header
        locale={locale}
        dict={dict}
        alternates={BLOG_ALTERNATES}
        current="blog"
      />
      <main id="main" tabIndex={-1}>
        <article lang={postLang} aria-labelledby="page-title">
          <header className="band page-band">
            <div className="container">
              <a
                className="link-strong article-band__back"
                href={listHref}
                lang={frameLang}
              >
                <span aria-hidden="true">← </span>
                {b.back}
              </a>
              <h1 id="page-title" className="text-h2">
                {post.title}
              </h1>
              {date || meta.length ? (
                <p className="text-small article-band__meta" lang={frameLang}>
                  {date ? (
                    <time className="post__date" dateTime={date.iso}>
                      {date.label}
                    </time>
                  ) : null}
                  {date && meta.length ? (
                    <span aria-hidden="true">{" · "}</span>
                  ) : null}
                  {meta.join(" · ")}
                </p>
              ) : null}
            </div>
          </header>
          <div className="container article">
            <div className="article__main">
              {cover ? (
                <div className="article__cover">
                  {/* Décorative (le H1 est juste au-dessus) ; hôte quelconque : non optimisée, sans référent */}
                  <Image
                    src={cover}
                    alt=""
                    fill
                    unoptimized
                    preload
                    referrerPolicy="no-referrer"
                  />
                </div>
              ) : null}
              {body}
              <footer className="article__end" lang={frameLang}>
                <p className="text-small text-muted">{b.note}</p>
                <ul className="article__links" role="list">
                  <li>
                    <a className="link-strong" href={listHref}>
                      <span aria-hidden="true">← </span>
                      {b.back}
                    </a>
                  </li>
                  <li>
                    <a
                      className="link-strong"
                      href={`${localePath(locale, "/projects")}${PROCESS_ANCHOR}`}
                    >
                      {b.process}
                    </a>
                  </li>
                </ul>
              </footer>
            </div>
            <aside
              className="article-aside"
              aria-label={a.label}
              lang={frameLang}
            >
              {headings.length >= 2 ? (
                <ArticleToc headings={headings} title={a.toc} itemsLang={frameLang ? postLang : undefined} />
              ) : null}
              {tags.length ? (
                <section
                  className="article-aside__block"
                  aria-labelledby="article-tags-title"
                >
                  <h2 id="article-tags-title" className="article-aside__title">
                    {a.tags}
                  </h2>
                  <ul
                    role="list"
                    className="article-aside__tags"
                    lang={postLang}
                  >
                    {tags.map((tag) => (
                      <li key={tag}>
                        <span className="pill pill--small">{tag}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              ) : null}
              <section
                className="article-aside__block"
                aria-labelledby="article-share-title"
              >
                <h2 id="article-share-title" className="article-aside__title">
                  {a.share}
                </h2>
                <ul role="list" className="article-aside__share">
                  {share.map((s) => (
                    <li key={s.name}>
                      <ExternalLink
                        className="link-strong"
                        href={s.href}
                        newTab={dict.newTab}
                      >
                        {s.name}
                      </ExternalLink>
                    </li>
                  ))}
                  <li>
                    <CopyLinkButton url={url} label={a.copy} done={a.copied} />
                  </li>
                </ul>
              </section>
              {others.length ? (
                <section
                  className="article-aside__block"
                  aria-labelledby="article-related-title"
                >
                  <h2
                    id="article-related-title"
                    className="article-aside__title"
                  >
                    {a.related}
                  </h2>
                  <ul role="list" className="article-related">
                    {others.map((p) => {
                      const d = formatPostDate(p, locale);
                      return (
                        <li key={p.id}>
                          <a
                            href={`/blog/${encodeURIComponent(p.id)}`}
                            lang={postLocale(p)}
                          >
                            {p.title}
                          </a>
                          {d ? (
                            <time
                              className="text-muted post__date article-related__date"
                              dateTime={d.iso}
                            >
                              {d.label}
                            </time>
                          ) : null}
                        </li>
                      );
                    })}
                  </ul>
                </section>
              ) : null}
            </aside>
          </div>
        </article>
      </main>
      <Footer locale={locale} dict={dict} alternates={BLOG_ALTERNATES} />
    </>
  );
}
