import type { ReactElement } from "react";
import Markdown, { type Components, type UrlTransform } from "react-markdown";
import remarkGfm from "remark-gfm";

// Corps Markdown d'un article (DESIGN.md 8, Article), rendu côté serveur par react-markdown + GFM.
// Le contenu vient d'un LLM (validé sur Telegram, mais sans relecture ligne à ligne) : il est traité comme non fiable.
// - Aucun HTML brut interprété : `skipHtml` retire les balises du Markdown (pas de rehype-raw).
// - URL filtrées par `safeUrl` : images en https seulement ; liens en https, http, mailto ou chemins
//   relatifs du site ; tout le reste (javascript:, data:, `//hôte`, `/\hôte`…) est retiré.
// - Liens externes en `rel="noopener noreferrer nofollow ugc"`, images sans référent, chargées à la demande.
// Le H1 de la page est le titre de l'article : un premier `# Titre` identique au titre est retiré, un autre
// « # » du corps devient un h2 ; h5 et h6 deviennent des h4.
// Chaque h2 reçoit un `id` tiré de son texte (sans accents, dédoublonné) : `renderArticle` renvoie le corps et
// la liste de ces intertitres, qui alimente le sommaire de la colonne de droite (2026-12-14).

const LINK_PROTOCOLS = new Set(["http", "https", "mailto"]);
const SITE_HOST = /^(www\.)?jack0237\.com$/i;

/** URL nettoyée, ou chaîne vide si elle est refusée (le composant retire alors l'image ou le lien). */
const safeUrl: UrlTransform = (url, key) => {
  // Les navigateurs ignorent tabulations et retours à la ligne dans une URL : on les retire avant de juger.
  const value = url.replace(/[\u0000-\u001F\u007F]/g, "").trim();
  const colon = value.indexOf(":");
  const end = value.search(/[/?#]/);
  const protocol = colon !== -1 && (end === -1 || colon < end) ? value.slice(0, colon).toLowerCase() : null;
  if (key === "src") return protocol === "https" && value.startsWith("https://") ? value : "";
  if (key !== "href") return "";
  if (protocol !== null) return LINK_PROTOCOLS.has(protocol) ? value : "";
  // Chemin relatif : refuser ce qu'un navigateur lit comme une URL sans protocole (`//hôte`, `/\hôte`, `\\hôte`)
  return /^[/\\]{2}/.test(value) ? "" : value;
};

function isExternal(href: string): boolean {
  try {
    const { protocol, hostname } = new URL(href);
    return (protocol === "https:" || protocol === "http:") && !SITE_HOST.test(hostname);
  } catch {
    return false; // chemin relatif ou mailto:
  }
}

const components: Components = {
  h1: ({ node: _node, ...props }) => <h2 {...props} />,
  h5: ({ node: _node, ...props }) => <h4 {...props} />,
  h6: ({ node: _node, ...props }) => <h4 {...props} />,
  // Lien refusé par safeUrl : texte seul
  a: ({ node: _node, href, children, ...props }) =>
    href ? (
      <a href={href} rel={isExternal(href) ? "noopener noreferrer nofollow ugc" : undefined} {...props}>
        {children}
      </a>
    ) : (
      <span>{children}</span>
    ),
  // Blocs qui défilent horizontalement : atteignables au clavier (WCAG 2.1.1, règle axe scrollable-region-focusable)
  pre: ({ node: _node, ...props }) => <pre tabIndex={0} {...props} />,
  table: ({ node: _node, ...props }) => (
    <div className="prose__table" tabIndex={0}>
      <table {...props} />
    </div>
  ),
  // Image du Markdown : https seulement (sinon retirée), dimensions inconnues, donc <img> simple (pas next/image)
  img: ({ node: _node, src, alt, ...props }) =>
    typeof src === "string" && src ? (
      <img {...props} src={src} alt={alt ?? ""} loading="lazy" decoding="async" referrerPolicy="no-referrer" />
    ) : null,
};

// ------------------------------------------------------------------ titre en double

type MdNode = {
  type: string;
  depth?: number;
  value?: string;
  children?: MdNode[];
  data?: { hProperties?: Record<string, string> };
};

const textOf = (node: MdNode): string => node.value ?? (node.children ?? []).map(textOf).join("");
/** Comparaison à la casse et aux espaces près */
const norm = (s: string) => s.normalize("NFC").replace(/\s+/g, " ").trim().toLocaleLowerCase();

/** Plugin remark : retire le premier titre de niveau 1 s'il répète le titre de l'article. */
function remarkDropTitle({ title }: { title: string }) {
  return (tree: MdNode) => {
    const children = tree.children ?? [];
    const i = children.findIndex((n) => n.type === "heading" && n.depth === 1);
    if (i !== -1 && norm(textOf(children[i])) === norm(title)) children.splice(i, 1);
  };
}

// ------------------------------------------------------------------ intertitres et sommaire

export type ArticleHeading = { id: string; text: string };

/** Identifiant d'ancre lisible : minuscules sans accents, mots séparés par des tirets. */
function slugify(text: string): string {
  const slug = text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64);
  return slug || "section";
}

/** Plugin remark : `id` sur les titres rendus en h2 (niveaux 1 et 2), relevés dans `out` dans l'ordre. */
function remarkHeadingIds({ out }: { out: ArticleHeading[] }) {
  return (tree: MdNode) => {
    const seen = new Map<string, number>();
    for (const node of tree.children ?? []) {
      if (node.type !== "heading" || (node.depth !== 1 && node.depth !== 2)) continue;
      const text = textOf(node).replace(/\s+/g, " ").trim();
      if (!text) continue;
      const base = slugify(text);
      const n = (seen.get(base) ?? 0) + 1;
      seen.set(base, n);
      const id = n === 1 ? base : `${base}-${n}`;
      node.data = { ...node.data, hProperties: { ...node.data?.hProperties, id } };
      out.push({ id, text });
    }
  };
}

/**
 * Corps de l'article et ses intertitres h2. `Markdown` (version synchrone de react-markdown, sans hook)
 * est appelé directement pour que les intertitres soient relevés avant le rendu du sommaire.
 */
export function renderArticle(markdown: string, title: string): { body: ReactElement; headings: ArticleHeading[] } {
  const headings: ArticleHeading[] = [];
  const content = Markdown({
    children: markdown,
    remarkPlugins: [remarkGfm, [remarkDropTitle, { title }], [remarkHeadingIds, { out: headings }]],
    components,
    urlTransform: safeUrl,
    skipHtml: true,
  });
  return { body: <div className="prose">{content}</div>, headings };
}
