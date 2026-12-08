// Rendu des images OG de l'Accueil depuis og-home.html (Chrome headless via playwright-core).
// Usage : node docs/directions/og/render.mjs  ->  public/og/og-home-{fr,en}.png (variante « tableau »,
// validée par l'utilisateur le 2026-12-08, QA QL-03), copies de contrôle dans docs/directions/og/
// (`*-variante-tableau.png`) et l'ancien cadre « accueil » en aperçu seulement (`*-variante-accueil.png`).
// Prérequis (hors dépendances du projet) : playwright-core et Chrome.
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
const jobs = [
  ["fr", "tableau", path.join(root, "public/og/og-home-fr.png")],
  ["en", "tableau", path.join(root, "public/og/og-home-en.png")],
  ["fr", "tableau", path.join(dir, "og-home-fr-variante-tableau.png")],
  ["en", "tableau", path.join(dir, "og-home-en-variante-tableau.png")],
  ["fr", "accueil", path.join(dir, "og-home-fr-variante-accueil.png")],
  ["en", "accueil", path.join(dir, "og-home-en-variante-accueil.png")],
];
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH ?? "/usr/bin/google-chrome", headless: true });
const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
for (const [lang, cadre, out] of jobs) {
  await page.goto(`${src}?lang=${lang}&cadre=${cadre}`, { waitUntil: "load" });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: out, clip: { x: 0, y: 0, width: 1200, height: 630 } });
  console.log(out);
}
await browser.close();
