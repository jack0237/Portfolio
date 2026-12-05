import type { Dictionary } from "@/i18n/dictionaries";
import { RELANCEO_URL } from "@/lib/site";
import { ExternalLink } from "@/site/components/ExternalLink";

const IMG = "/images/projects";
// Largeur rendue : colonne 7/12 de la carte moins la plaque (530 px au plus) au bureau ;
// sous 960 px, l'aperçu du tableau de bord est affiché à 480 px au plus.
const SIZES_DESKTOP = "(min-width: 1200px) 530px, 42vw";
const SIZES_MOBILE = "min(480px, calc(100vw - 112px))";
const desktop = (ext: string) =>
  `${IMG}/relanceo-accueil-720.${ext} 720w, ${IMG}/relanceo-accueil-1080.${ext} 1080w, ${IMG}/relanceo-accueil-1440.${ext} 1440w`;
const mobile = (ext: string) =>
  `${IMG}/relanceo-apercu-tableau-480.${ext} 480w, ${IMG}/relanceo-apercu-tableau-960.${ext} 960w`;

// Carte Relanceo (DESIGN.md 6.2), réutilisée par la page Projets (DESIGN.md 8) : nom en h2 sous le H1
// de la page (h3 sur l'Accueil, sous le h2 « Projets » ; même taille visuelle dans les deux cas) et
// note sur l'isolation des données. Colonne gauche : accroche, problème, ce que ça fait. Colonne
// droite : capture, légende, Stack en pastilles (comme les étapes des automatisations), note éventuelle
// et bouton ; sous 960 px, même ordre en une colonne.
// Capture : page d'accueil de relanceo.cloud en 16:10 au bureau, recadrage de son aperçu du tableau
// de bord sous 960 px (ASSETS.md), d'où <picture> plutôt que next/image ; un seul alt décrit les deux.
export function RelanceoCard({
  dict,
  headingLevel = 3,
  note,
}: {
  dict: Dictionary;
  headingLevel?: 2 | 3;
  /** Note atténuée entre la Stack et le bouton (page Projets). */
  note?: string;
}) {
  const r = dict.home.projects.relanceo;
  const Name = headingLevel === 2 ? "h2" : "h3";
  return (
    <article className="relanceo" aria-labelledby="relanceo-title">
      <div className="relanceo__text">
        <p className="pill">{r.meta}</p>
        <Name id="relanceo-title" className="relanceo__name">
          {r.name}
        </Name>
        <p className="relanceo__subtitle text-lead">{r.subtitle}</p>

        <div className="relanceo__block">
          <p className="label">{r.problemLabel}</p>
          <p className="text-muted">{r.problem}</p>
        </div>
        <div className="relanceo__block">
          <p className="label">{r.doesLabel}</p>
          <ul className="bullets" role="list">
            {r.does.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="relanceo__aside">
        <figure className="capture">
          <div className="capture__plate">
            <picture>
              <source media="(max-width: 959px)" type="image/avif" srcSet={mobile("avif")} sizes={SIZES_MOBILE} width={480} height={310} />
              <source media="(max-width: 959px)" type="image/webp" srcSet={mobile("webp")} sizes={SIZES_MOBILE} width={480} height={310} />
              <source type="image/avif" srcSet={desktop("avif")} sizes={SIZES_DESKTOP} width={1440} height={900} />
              <source type="image/webp" srcSet={desktop("webp")} sizes={SIZES_DESKTOP} width={1440} height={900} />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`${IMG}/relanceo-accueil-1440.webp`}
                width={1440}
                height={900}
                alt={r.alt}
                fetchPriority="high"
                decoding="async"
              />
            </picture>
          </div>
          <figcaption className="capture__caption">{r.caption}</figcaption>
        </figure>

        <div className="relanceo__block">
          <p className="label" id="relanceo-stack">{r.stackLabel}</p>
          <ul className="relanceo__stack" role="list" aria-labelledby="relanceo-stack">
            {r.stack.map((tool) => (
              <li key={tool}>
                <span className="pill pill--small">{tool}</span>
              </li>
            ))}
          </ul>
        </div>
        {note ? <p className="relanceo__note text-small text-muted">{note}</p> : null}
        <div className="actions relanceo__actions">
          <ExternalLink className="btn btn--primary" href={RELANCEO_URL} newTab={dict.newTab}>
            {r.cta}
          </ExternalLink>
        </div>
      </div>
    </article>
  );
}
