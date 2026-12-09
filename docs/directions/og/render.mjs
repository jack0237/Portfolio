// Rendu des images de partage (OG, 1200 × 630) depuis og-home.html (Chrome headless via playwright-core).
// Usage :
//   node docs/directions/og/render.mjs           -> maquettes dans docs/directions/og/ (rien dans public/) :
//        Accueil (variante « tableau », validée le 2026-12-08 ; l'ancien cadre reste dispo via ?cadre=accueil),
//        Projets, CV, Blog en FR et EN, gabarits d'article, et la planche de contrôle à 600 × 315 (planche.png).
//   node docs/directions/og/render.mjs --public  -> écrit en plus les images servies par le site (validées le 2026-12-09) :
//        public/og/og-home-{fr,en}.png (l'anglais avec l'aperçu Relanceo aux textes anglais, QF-01) et
//        public/og/og-{projects,resume,blog}-{fr,en}.png. Les articles sont rendus par
//        src/app/(fr)/blog/[id]/opengraph-image.tsx (next/og), qui reprend le gabarit « article ».
// Prérequis (hors dépendances du projet) : playwright-core et Chrome ; polices Inter et Space Grotesk installées
// (aperçu Relanceo redessiné en anglais).
//   PLAYWRIGHT_FROM : un package.json depuis lequel playwright-core se résout (défaut : le repo relanceo voisin) ;
//   CHROME_PATH     : exécutable de Chrome (défaut : /usr/bin/google-chrome).
import { createRequire } from "module";
import { fileURLToPath, pathToFileURL } from "url";
import path from "path";
const require = createRequire(process.env.PLAYWRIGHT_FROM ?? path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../../../relanceo/package.json"));
const { chromium } = require("playwright-core");

const dir = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(dir, "../../..");
const src = pathToFileURL(path.join(dir, "og-home.html")).href;
const here = (name) => path.join(dir, name);

// Titres d'exemple des articles : pistes de SEO.md 6.3 (aucun article publié), et leur version anglaise (à valider).
const ARTICLE_FR = "Comment j'ai automatisé la publication de mon blog avec n8n et Gemini";
const ARTICLE_FR_LONG = "Relancer des factures impayées : ce que j'ai appris en construisant Relanceo";
const ARTICLE_EN = "How I automated my blog publishing with n8n and Gemini";

const jobs = [
  // [paramètres, fichier]
  ["page=home&lang=fr&cadre=tableau", here("og-home-fr-variante-tableau.png")],
  ["page=home&lang=en&cadre=tableau", here("og-home-en-variante-tableau.png")],
  ["page=home&lang=fr&cadre=tableau-html", here("og-home-fr-controle-redessin.png")],
  ...["fr", "en"].flatMap((lang) =>
    ["projects", "resume", "blog"].map((p) => [`page=${p}&lang=${lang}`, here(`og-${p}-${lang}.png`)])),
  [`page=article&lang=fr&title=${encodeURIComponent(ARTICLE_FR)}`, here("og-article-fr.png")],
  [`page=article&lang=fr&cover=exemple&title=${encodeURIComponent(ARTICLE_FR_LONG)}`, here("og-article-fr-couverture-titre-long.png")],
  [`page=article&lang=en&title=${encodeURIComponent(ARTICLE_EN)}`, here("og-article-en.png")],
  [`page=article&lang=fr&cover=exemple&title=${encodeURIComponent(ARTICLE_FR)}`, here("og-article-fr-couverture.png")],
];
if (process.argv.includes("--public")) {
  jobs.push(["page=home&lang=fr&cadre=tableau", path.join(root, "public/og/og-home-fr.png")]);
  jobs.push(["page=home&lang=en&cadre=tableau", path.join(root, "public/og/og-home-en.png")]);
  for (const lang of ["fr", "en"])
    for (const p of ["projects", "resume", "blog"])
      jobs.push([`page=${p}&lang=${lang}`, path.join(root, `public/og/og-${p}-${lang}.png`)]);
}

const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH ?? "/usr/bin/google-chrome", headless: true });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
for (const [params, out] of jobs) {
  await page.goto(`${src}?${params}`, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: out, clip: { x: 0, y: 0, width: 1200, height: 630 } });
  console.log(out);
}

// Planche de contrôle : chaque image réduite à 600 × 315 (taille d'un aperçu de partage).
const board = await browser.newPage({ viewport: { width: 1288, height: 800 }, deviceScaleFactor: 1 });
await board.goto(pathToFileURL(here("planche.html")).href, { waitUntil: "load" });
await board.screenshot({ path: here("planche.png"), fullPage: true });
console.log(here("planche.png"));
await browser.close();
