import localFont from "next/font/local";

// Deux familles auto-hébergées (OFL 1.1), aucun appel à Google Fonts (DESIGN.md 2.2).
// Mona Sans : texte, graisses 400 et 600, largeur normale. Le code utilise la pile mono système.
export const mona = localFont({
  src: "../fonts/mona-sans-var-latin.woff2",
  weight: "400 600",
  style: "normal",
  variable: "--font-mona",
  display: "swap",
  preload: true,
  adjustFontFallback: "Arial",
  fallback: ["system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
  declarations: [{ prop: "font-stretch", value: "100%" }],
});

// Bricolage Grotesque : titres de 20 px et plus et logotype, graisse 700 seule, sous-ensemble latin.
export const bricolage = localFont({
  src: "../fonts/bricolage-grotesque-700-latin.woff2",
  weight: "700",
  style: "normal",
  variable: "--font-bricolage",
  display: "swap",
  preload: true,
  adjustFontFallback: "Arial",
  fallback: ["system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
});

export const fontVariables = `${mona.variable} ${bricolage.variable}`;
