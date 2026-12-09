import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { ReactElement } from "react";
import { ImageResponse } from "next/og";
import { getDictionary } from "@/i18n/dictionaries";
import { REVALIDATE_SECONDS, blogCoverUrl, getBlogPost, postLocale, type BlogPost } from "@/lib/api";
import { countLines, readFontMetrics, type FontMetrics } from "@/lib/font-metrics";
import type { Locale } from "@/lib/site";
import { J as LOGO_J, MOT as LOGO_MOT, VIEWBOX as LOGO_VIEWBOX } from "@/site/components/Logo";

// Image de partage d'un article (SEO.md P1-6, 2.5), 1200 x 630, gabarit « article » de
// docs/directions/og/og-home.html (maquettes og-article-*.png, validées le 2026-12-09), rendu par next/og :
// - sans couverture : titre pleine largeur, corps selon la longueur, 3 lignes au plus puis « … » ;
// - avec couverture (URL https, PNG, JPEG ou GIF lisible) : titre à gauche (5 lignes au plus), couverture 16:9
//   sur la plaque jaune pâle à droite ;
// - couverture injoignable, non https, redirigée sans pouvoir être revérifiée, trop lourde ou d'un format que
//   next/og ne lit pas (WebP, AVIF, SVG) : gabarit sans couverture ; article introuvable ou API en erreur : image générique du blog (public/og/og-blog-fr.png).
// Ce fichier fournit og:image (URL, type, dimensions, alt) : generateMetadata de page.tsx ne doit pas déclarer
// `openGraph.images` ni `twitter.images` (sinon Next.js garde ces valeurs et ignore ce fichier) ; twitter:image
// reprend og:image (complétion automatique de Next.js).
// Polices : ttf uniquement (next/og ne lit pas le woff2), OFL 1.1, docs/ASSETS.md.

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
// Rendue à la demande, mise en cache par le CDN (`s-maxage` de 300 s, voir `png()`) : une route ISR interdit la
// lecture `no-store` de la couverture, et le cache de données de Next lirait tout son corps avant notre limite.
export const dynamic = "force-dynamic";

const COLOR = { brand: "#FFD43B", brandPale: "#FFF3C4", ink: "#16140F", paper: "#F7F5EE" };
const MARGIN = 64;
const IMAGE_ID = "og";
/**
 * Couverture au-delà de laquelle on renonce (gabarit sans couverture), contrôlée en flux. Lue en `no-store`
 * plutôt qu'avec une limite de 2 Mo (L6R-06) : le cache de données de Next lit tout le corps (`arrayBuffer`)
 * avant de rendre la réponse, ce qui annulerait la limite en flux ; l'image produite est mise en cache par le CDN.
 */
const COVER_MAX_BYTES = 5 * 1024 * 1024;
const COVER_TIMEOUT_MS = 4000;
/** Redirections suivies au plus, chacune revérifiée (https, hôte nommé). */
const COVER_MAX_REDIRECTS = 3;
/** Longueur au-delà de laquelle le titre est coupé dans le texte alternatif (CONTENT.md 10). */
const ALT_TITLE_MAX = 70;

type OgFont = { name: string; data: Buffer; weight: 600 | 700; style: "normal" };
const fontFile = (name: string) => readFile(join(process.cwd(), "src/fonts/og", name));
let fonts: Promise<{ list: OgFont[]; title: FontMetrics }> | undefined;
/** Polices lues une fois par instance ; chasses de Bricolage pour décider de l'équilibrage du titre. */
const loadFonts = () =>
  (fonts ??= Promise.all([fontFile("BricolageGrotesque-Bold.ttf"), fontFile("MonaSans-SemiBold.ttf")]).then(
    ([bricolage, mona]) => ({
      list: [
        { name: "Bricolage", data: bricolage, weight: 700, style: "normal" },
        { name: "Mona", data: mona, weight: 600, style: "normal" },
      ],
      title: readFontMetrics(bricolage),
    })
  ));

/** Français : espace insécable avant « : ; ! ? » (règle des dictionnaires), sinon le signe part seul à la ligne. */
const typoTitle = (title: string, locale: Locale) =>
  locale === "fr" ? title.replace(/\s+([:;!?])/g, "\u00a0$1") : title;

/** Titre coupé sur une frontière de mot vers 70 caractères, avec « … » (texte alternatif seulement). */
function clipTitle(title: string): string {
  if (title.length <= ALT_TITLE_MAX) return title;
  const cut = title.slice(0, ALT_TITLE_MAX);
  const space = cut.search(/\s\S*$/);
  return `${(space > 40 ? cut.slice(0, space) : cut).replace(/[\s,;:.!?]+$/, "")}…`;
}

/** Type d'image reconnu par next/og (octets de tête) ; null = format non pris en charge. */
function imageType(bytes: Uint8Array): string | null {
  const starts = (sig: number[]) => sig.every((b, i) => bytes[i] === b);
  if (starts([0xff, 0xd8, 0xff])) return "image/jpeg";
  if (starts([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) return "image/png";
  if (starts([0x47, 0x49, 0x46, 0x38])) return "image/gif";
  return null;
}

/**
 * Contrôles statiques d'une URL de couverture, communs au texte alternatif et à la route d'image : https, hôte
 * nommé (ni `localhost`, ni adresse IP littérale), extension absente ou d'un format que next/og lit.
 */
function coverUrlOk(raw: string): URL | null {
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return null;
  }
  // Point final retiré (`localhost.` vaut `localhost`, L6R-08). Un nom public qui résout vers une IP privée
  // passerait encore : non couvrable sans résolution DNS (URL saisie par l'admin, Vercel sans réseau privé).
  const host = url.hostname.toLowerCase().replace(/\.+$/, "");
  if (url.protocol !== "https:" || url.username || url.password) return null;
  if (host === "localhost" || host.endsWith(".localhost") || host.startsWith("[") || /^[\d.]+$/.test(host)) return null;
  if (/\.(webp|avif|svgz?|heic|heif|bmp|tiff?)$/i.test(url.pathname)) return null;
  return url;
}

/** URL de couverture retenue pour un article (blogCoverUrl, puis contrôles statiques), ou null. */
const coverUrlOf = (post: BlogPost) => {
  const raw = blogCoverUrl(post.image);
  return raw ? coverUrlOk(raw) : null;
};

/** Corps lu par morceaux, abandonné dès que le cumul dépasse `max` octets ; null au-delà. */
async function readCapped(res: Response, max: number): Promise<Uint8Array | null> {
  if (!res.body) return null;
  const reader = res.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > max) {
      await reader.cancel().catch(() => {});
      return null;
    }
    chunks.push(value);
  }
  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return bytes;
}

/**
 * Couverture en data URI, ou null : injoignable, redirection non vérifiable (hors https, hôte refusé, trop de
 * sauts), plus de 5 Mo, format illisible par next/og.
 */
async function loadCover(start: URL): Promise<string | null> {
  const signal = AbortSignal.timeout(COVER_TIMEOUT_MS);
  try {
    let url = start;
    for (let hop = 0; ; hop++) {
      const res = await fetch(url, { cache: "no-store", redirect: "manual", signal });
      if (res.status >= 300 && res.status < 400) {
        await res.body?.cancel().catch(() => {});
        const location = res.headers.get("location");
        const next = location && hop < COVER_MAX_REDIRECTS ? coverUrlOk(new URL(location, url).href) : null;
        if (!next) return null;
        url = next;
        continue;
      }
      if (!res.ok || Number(res.headers.get("content-length")) > COVER_MAX_BYTES) {
        await res.body?.cancel().catch(() => {});
        return null;
      }
      const bytes = await readCapped(res, COVER_MAX_BYTES);
      const type = bytes ? imageType(bytes) : null;
      return bytes && type ? `data:${type};base64,${Buffer.from(bytes).toString("base64")}` : null;
    }
  } catch (err) {
    console.error("[og] couverture illisible :", (err as Error).message);
    return null;
  }
}

/** Article, ou null s'il n'existe pas ou si l'API est en erreur (journalisé). */
async function loadPost(id: string): Promise<BlogPost | null> {
  try {
    return await getBlogPost(id);
  } catch (err) {
    console.error("[og] article illisible :", (err as Error).message);
    return null;
  }
}

// next/og passe `params` en objet à generateImageMetadata et en promesse à l'image : `await` couvre les deux.
// Au build, generateImageMetadata est appelé sans paramètres : aucun appel à l'API dans ce cas.
type Params = { id?: string } | Promise<{ id?: string }> | undefined;

/**
 * Une seule image par article ; son texte alternatif suit la langue de l'article et annonce la couverture si son
 * URL passe les contrôles statiques de la route (sans la télécharger : la page n'attend pas la couverture). Si le
 * téléchargement échoue ensuite, l'image sort sans couverture alors que l'alt la cite : écart accepté (L6R-02).
 */
export async function generateImageMetadata({ params }: { params: Params }) {
  const id = (await params)?.id;
  const post = id ? await loadPost(id) : null;
  let alt = getDictionary("fr").blog.meta.ogAlt;
  if (post) {
    const locale = postLocale(post);
    const { articleOgAlt } = getDictionary(locale).blog;
    const title = typoTitle(clipTitle(post.title), locale);
    alt = (coverUrlOf(post) ? articleOgAlt.cover : articleOgAlt.plain).replace("{title}", () => title);
  }
  return [{ id: IMAGE_ID, alt, size, contentType }];
}

const [, , LOGO_W, LOGO_H] = LOGO_VIEWBOX.split(" ").map(Number);

function Logo() {
  return (
    <svg width={Math.round((44 * LOGO_W) / LOGO_H)} height={44} viewBox={LOGO_VIEWBOX}>
      <path fill={COLOR.ink} d={LOGO_J} />
      <path fill={COLOR.ink} d={LOGO_MOT} />
    </svg>
  );
}

/** Gabarit « article » : mêmes cotes que og-home.html (?page=article). */
type CardProps = { title: string; label: string; cover: string | null; metrics: FontMetrics };

function ArticleCard({ title, label, cover, metrics }: CardProps) {
  const n = title.length;
  const fontSize = cover ? (n <= 50 ? 52 : n <= 80 ? 46 : 40) : n <= 45 ? 80 : n <= 75 ? 68 : 56;
  const width = cover ? 440 : 1000;
  const maxLines = cover ? 5 : 3;
  const letterSpacing = -0.01 * fontSize;
  const lineHeight = cover ? 1.08 : 1.05;
  // Coupe faite ici, sur une frontière de mot, plutôt que par `lineClamp` : Satori couperait au milieu d'un mot
  // et, combiné à `textWrap: balance`, mesurerait le texte déjà rogné et resserrerait le titre jusqu'à en
  // couper la moitié. Le texte retenu tient dans la limite (mesure par excès) ; hauteur bornée par sécurité.
  const fits = (text: string) => countLines(text, metrics, { fontSize, letterSpacing, width }) <= maxLines;
  let shown = title;
  if (!fits(shown)) {
    const words = title.split(" ");
    while (words.length > 1 && !fits(`${words.join(" ")}…`)) words.pop();
    shown = `${words.join(" ").replace(/[\s,;:.!?]+$/, "")}…`;
  }
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        background: COLOR.brand,
        color: COLOR.ink,
        fontFamily: "Mona",
        fontWeight: 600,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: MARGIN,
          top: MARGIN,
          bottom: MARGIN,
          width: cover ? 440 : 1200 - 2 * MARGIN,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: cover ? "flex-start" : "space-between",
            gap: 20,
          }}
        >
          <Logo />
          <div
            style={{
              display: "flex",
              background: COLOR.ink,
              color: COLOR.brand,
              fontSize: 22,
              lineHeight: 1,
              padding: "10px 14px",
              borderRadius: 4,
            }}
          >
            {label}
          </div>
        </div>
        <div
          style={{
            display: "block",
            marginTop: "auto",
            marginBottom: "auto",
            maxWidth: width,
            fontFamily: "Bricolage",
            fontWeight: 700,
            fontSize,
            lineHeight,
            letterSpacing,
            textWrap: "balance",
            maxHeight: Math.ceil(maxLines * lineHeight * fontSize),
            overflow: "hidden",
          }}
        >
          {shown}
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: cover ? "column" : "row",
            alignItems: cover ? "flex-start" : "baseline",
            gap: cover ? 12 : 28,
            fontSize: 26,
            lineHeight: 1,
          }}
        >
          <div style={{ display: "flex" }}>Wilfried NGUEGUIM</div>
          <div style={{ display: "flex" }}>jack0237.com/blog</div>
        </div>
      </div>
      {cover && (
        <div
          style={{
            position: "absolute",
            right: MARGIN,
            top: (630 - 354) / 2,
            width: 592,
            display: "flex",
            padding: 24,
            background: COLOR.brandPale,
            borderRadius: 6,
          }}
        >
          <div
            style={{
              display: "flex",
              width: 544,
              height: 306,
              border: `2px solid ${COLOR.ink}`,
              borderRadius: 4,
              overflow: "hidden",
              background: COLOR.paper,
            }}
          >
            <img src={cover} alt="" width={540} height={302} style={{ width: 540, height: 302, objectFit: "cover" }} />
          </div>
        </div>
      )}
    </div>
  );
}

/** Rendu complet en mémoire : une erreur de Satori ou de Resvg est attrapée ici, pas au milieu du flux. */
async function renderPng(element: ReactElement, fontList: OgFont[]): Promise<ArrayBuffer | null> {
  try {
    return await new ImageResponse(element, { ...size, fonts: fontList }).arrayBuffer();
  } catch (err) {
    console.error("[og] rendu impossible :", (err as Error).message);
    return null;
  }
}

const png = (body: BodyInit, maxAge: number) =>
  new Response(body, {
    headers: {
      "content-type": contentType,
      "cache-control": `public, max-age=${maxAge}, s-maxage=${maxAge}, stale-while-revalidate=86400`,
    },
  });

/** Image générique du blog (même fichier que la page /blog), cache court : l'article peut arriver ensuite. */
async function genericBlogImage() {
  return png(new Uint8Array(await readFile(join(process.cwd(), "public/og/og-blog-fr.png"))), 60);
}

export default async function Image({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const post = await loadPost(id);
  if (!post) return genericBlogImage();
  const locale = postLocale(post);
  const title = typoTitle(post.title, locale);
  const label = getDictionary(locale).blog.title;
  const coverUrl = coverUrlOf(post);
  const cover = coverUrl ? await loadCover(coverUrl) : null;
  let loaded: Awaited<ReturnType<typeof loadFonts>>;
  try {
    loaded = await loadFonts();
  } catch (err) {
    fonts = undefined;
    console.error("[og] polices illisibles :", (err as Error).message);
    return genericBlogImage();
  }
  const card = (src: string | null) => (
    <ArticleCard title={title} label={label} cover={src} metrics={loaded.title} />
  );
  const image =
    (cover && (await renderPng(card(cover), loaded.list))) ||
    (await renderPng(card(null), loaded.list));
  return image ? png(image, REVALIDATE_SECONDS) : genericBlogImage();
}
