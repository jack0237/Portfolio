import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Wilfried NGUEGUIM | Jack0237",
    short_name: "Jack0237",
    description: "Dev full-stack & automatisation IA",
    start_url: "/",
    display: "browser",
    background_color: "#FAFAF8",
    theme_color: "#FAFAF8",
    lang: "fr",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icon-512-maskable.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
    ],
  };
}
