import type { Metadata } from "next";
import "./globals.css";
import { RootDocument } from "@/site/RootDocument";
import { NotFoundPage } from "@/site/components/NotFoundPage";
import { baseMetadata, baseViewport } from "@/site/metadata";

// 404 globale (plusieurs layouts racines FR / EN) : toute URL qui ne correspond à aucune route (`/zzz`,
// `/projects/zzz`, `/en/zzz`, `/en/blog/zzz`), vraie réponse 404 rendue côté serveur (SEO.md 2.4). La page ne
// connaît pas la langue du visiteur : français d'abord (langue de « / » et de <html lang>), puis la version
// anglaise complète (NotFoundPage `bilingual`). Une 404 anglaise sous /en demanderait une route attrape-tout
// dynamique, dont la 404 n'est rendue qu'en JavaScript (coquille d'erreur de Next) : écartée. Même document
// que les layouts (RootDocument : lien d'évitement, sprite du logo), sans le JSON-LD de la personne.
export const metadata: Metadata = {
  ...baseMetadata,
  title: { absolute: "404 | Page introuvable | Jack0237" },
  description: "Page introuvable. Page not found.",
  robots: { index: false, follow: true },
};

export const viewport = baseViewport;

export default function GlobalNotFound() {
  return (
    <RootDocument locale="fr" person={false}>
      <NotFoundPage locale="fr" bilingual />
    </RootDocument>
  );
}
