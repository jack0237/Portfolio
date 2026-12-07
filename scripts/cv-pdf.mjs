// Génère les PDF du CV (FR et EN) en imprimant /resume et /en/resume avec Chrome headless.
// Le contenu vient donc de la page (dictionnaires) ; la feuille d'impression est dans resume.css.
//
// Usage : npm run build && npm start -- -p 3134   (dans un autre terminal)
//         CV_PHONE="06 00 00 00 00" node scripts/cv-pdf.mjs [http://localhost:3134]
//
// Le téléphone n'est jamais dans le code ni dans la page : il est lu dans CV_PHONE et placé seulement
// dans la copie imprimée. Sans CV_PHONE, le PDF sort sans téléphone.
//
// La copie imprimée est servie par un relais local qui transmet tout le reste au serveur du site :
// même origine pour la page, ses CSS et ses polices (une page ouverte en file:// ne charge pas les polices).
import { execFile } from "node:child_process";
import { createServer } from "node:http";
import { join, resolve } from "node:path";
import { promisify } from "node:util";

const BASE = (process.argv[2] ?? "http://localhost:3134").replace(/\/$/, "");
const CHROME = process.env.CHROME_BIN ?? "google-chrome";
const PHONE = (process.env.CV_PHONE ?? "").trim();
// CV_OUT : dossier de sortie (par défaut public/, servi par le site).
const OUT = resolve(process.env.CV_OUT ?? resolve(import.meta.dirname, "../public"));

const TARGETS = [
  { path: "/resume", file: "CV-Wilfried-NGUEGUIM.pdf" },
  { path: "/en/resume", file: "Resume-Wilfried-NGUEGUIM-EN.pdf" },
];
const PRINT_PREFIX = "/__cv-print";
const SLOT = '<li data-cv-phone=""></li>';

const escapeHtml = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

/** Page imprimée : téléphone placé, scripts retirés (page statique, le routeur de Next.js n'y sert à rien). */
async function printableHtml(path) {
  const res = await fetch(BASE + path);
  if (!res.ok) throw new Error(`${path} : HTTP ${res.status}`);
  let html = await res.text();
  if (!html.includes(SLOT)) throw new Error(`${path} : emplacement du téléphone introuvable`);
  if (PHONE) html = html.replace(SLOT, `<li data-cv-phone="">${escapeHtml(PHONE)}</li>`);
  return html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, "");
}

const server = createServer(async (req, res) => {
  try {
    if (req.url.startsWith(PRINT_PREFIX)) {
      const html = await printableHtml(req.url.slice(PRINT_PREFIX.length));
      res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
      res.end(html);
      return;
    }
    const upstream = await fetch(BASE + req.url);
    res.writeHead(upstream.status, { "content-type": upstream.headers.get("content-type") ?? "application/octet-stream" });
    res.end(Buffer.from(await upstream.arrayBuffer()));
  } catch (err) {
    res.writeHead(502).end(String(err));
  }
});
await new Promise((ok) => server.listen(0, "127.0.0.1", ok));
const relay = `http://127.0.0.1:${server.address().port}`;

try {
  for (const { path, file } of TARGETS) {
    await printableHtml(path); // échoue tôt si la page ou l'emplacement manque
    await promisify(execFile)(CHROME, [
      "--headless=new",
      "--disable-gpu",
      "--no-pdf-header-footer",
      "--virtual-time-budget=5000",
      `--print-to-pdf=${join(OUT, file)}`,
      `${relay}${PRINT_PREFIX}${path}`,
    ]);
    console.log(`${join(OUT, file)}${PHONE ? "" : " (sans téléphone)"}`);
  }
} finally {
  server.close();
}
