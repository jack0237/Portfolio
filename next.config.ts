import type { NextConfig } from "next";

const BLOG_HOST = "blog.jack0237.com";

// Donnée réelle calculée au build : date de mise à jour (footer, JSON-LD).
const nextConfig: NextConfig = {
  reactStrictMode: true,
  env: {
    NEXT_PUBLIC_BUILD_DATE: new Date().toISOString(),
  },
  poweredByHeader: false,
  experimental: {
    // Plusieurs layouts racines (FR, EN, pages héritées, admin) : 404 globale unique.
    globalNotFound: true,
  },
  async redirects() {
    return [
      // CV et certifications fusionnés (SEO.md 2.4) ; aucune certification publiée (BRIEF, lot 3) :
      // l'ancienne URL mène au CV, sans ancre.
      { source: "/certifications", destination: "/resume", permanent: true },
      { source: "/en/certifications", destination: "/en/resume", permanent: true },
      // blog.jack0237.com devient une simple redirection vers /blog (SEO.md 2.6, option A).
      {
        source: "/",
        has: [{ type: "host", value: BLOG_HOST }],
        destination: "https://jack0237.com/blog",
        permanent: true,
      },
      // Icônes demandées à la racine du sous-domaine (navigateurs, robot favicon de Google) : vers les icônes
      // du site, pas vers /blog/<fichier> qui n'existe pas.
      {
        source: "/:icon(favicon\\.ico|apple-touch-icon\\.png|icon\\.svg|icon-[0-9a-z-]+\\.png)",
        has: [{ type: "host", value: BLOG_HOST }],
        destination: "https://jack0237.com/:icon",
        permanent: true,
      },
      {
        source: "/:path+",
        has: [{ type: "host", value: BLOG_HOST }],
        destination: "https://jack0237.com/blog/:path+",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
