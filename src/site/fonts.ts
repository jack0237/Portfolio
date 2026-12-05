import localFont from "next/font/local";

// Une seule famille, auto-hébergée (OFL 1.1), aucun appel à Google Fonts (DESIGN.md 2.2).
// Graisses 400 et 600 seulement, largeur normale. Le code utilise la pile mono système.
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

export const fontVariables = mona.variable;
