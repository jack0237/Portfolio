import type { Dictionary } from "@/i18n/dictionaries";
import { RELANCEO_URL } from "@/lib/site";
import { ExternalLink } from "@/site/components/ExternalLink";

const IMG = "/images/projects/relanceo-accueil";
// Largeur rendue de la capture : colonne 7/12 de la carte (580 px au plus), carte pleine largeur sous 960 px.
const SIZES_DESKTOP = "(min-width: 1280px) 580px, 46vw";
const SIZES_MOBILE = "calc(100vw - 80px)";
const desktop = (ext: string) => `${IMG}-720.${ext} 720w, ${IMG}-1080.${ext} 1080w, ${IMG}-1440.${ext} 1440w`;
const mobile = (ext: string) => `${IMG}-mobile-600.${ext} 600w, ${IMG}-mobile-1200.${ext} 1200w`;

// Carte Relanceo (DESIGN.md 5.1), réutilisée telle quelle par la page Projets au lot 2.
// Capture : fichiers déjà optimisés (ASSETS.md, refonte 2), direction artistique 16:10 au bureau
// et recadrage 4:3 dédié sous 960 px, d'où <picture> plutôt que next/image.
export function RelanceoCard({ dict }: { dict: Dictionary }) {
  const r = dict.home.projects.relanceo;
  return (
    <article className="card relanceo" aria-labelledby="relanceo-title">
      <div className="relanceo__text">
        <p className="text-small text-muted">{r.meta}</p>
        <h3 id="relanceo-title" className="text-h2 relanceo__name">
          {r.name}
        </h3>
        <p className="relanceo__subtitle">{r.subtitle}</p>

        <div className="relanceo__block">
          <p className="label">{r.problemLabel}</p>
          <p className="text-muted">{r.problem}</p>
        </div>
        <div className="relanceo__block">
          <p className="label">{r.doesLabel}</p>
          <ul className="bullets text-muted" role="list">
            {r.does.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="relanceo__block">
          <p className="label">{r.stackLabel}</p>
          <p className="text-small text-muted">{r.stack}</p>
        </div>
        <div className="actions relanceo__actions">
          <ExternalLink className="btn" href={RELANCEO_URL} newTab={dict.newTab}>
            {r.cta}
          </ExternalLink>
        </div>
      </div>

      <figure className="capture relanceo__capture">
        <div className="capture__frame">
          <picture>
            <source media="(min-width: 960px)" type="image/avif" srcSet={desktop("avif")} sizes={SIZES_DESKTOP} width={1440} height={900} />
            <source media="(min-width: 960px)" type="image/webp" srcSet={desktop("webp")} sizes={SIZES_DESKTOP} width={1440} height={900} />
            <source type="image/avif" srcSet={mobile("avif")} sizes={SIZES_MOBILE} width={1200} height={900} />
            <source type="image/webp" srcSet={mobile("webp")} sizes={SIZES_MOBILE} width={1200} height={900} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`${IMG}-mobile-1200.webp`}
              width={1200}
              height={900}
              alt={r.alt}
              fetchPriority="high"
              decoding="async"
            />
          </picture>
        </div>
        <figcaption className="capture__caption">{r.caption}</figcaption>
      </figure>
    </article>
  );
}
