import type { Dictionary, OtherProject, ProjectCapture } from "@/i18n/dictionaries";
import { getDictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/lib/site";
import { ExternalLink } from "@/site/components/ExternalLink";
import { Breadcrumbs } from "@/site/components/JsonLd";
import { Footer } from "@/site/components/Footer";
import { Header } from "@/site/components/Header";
import { Steps } from "@/site/components/Steps";
import { RelanceoCard } from "@/site/home/RelanceoCard";
import "./projects.css";

const ALTERNATES = { fr: "/projects", en: "/en/projects" };
const IMG = "/images/projects";
// Largeur rendue : colonne 8/12 d'une ligne moins la plaque (672 px au plus) au bureau ;
// sous 960 px, pleine largeur moins les marges et la plaque.
const CAPTURE_SIZES = "(min-width: 1200px) 672px, (min-width: 960px) 60vw, calc(100vw - 72px)";

// Page Projets (DESIGN.md 8, CONTENT.md 6) : bande jaune (H1 + intro), carte Relanceo qui la chevauche
// comme sur l'Accueil, automatisations détaillées puis « Autres projets » en lignes à filets.
// Les intertitres sont des h2 affichés en taille h3 (32 / 26), comme « Automatisations » sur l'Accueil.
// Liste gérée dans le code (dictionnaires FR/EN), plus dans l'API : page statique, sans état de
// chargement, vide ni erreur. Rendu serveur ; seul le menu mobile de l'en-tête est un composant client.
export function ProjectsPage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const p = dict.projects;
  return (
    <>
      <Breadcrumbs locale={locale} name={p.title} path={ALTERNATES[locale]} />
      <Header locale={locale} dict={dict} alternates={ALTERNATES} current="projects" />
      <main id="main" tabIndex={-1}>
        <section className="band page-band page-band--overlap" aria-labelledby="page-title">
          <div className="container">
            <h1 id="page-title" className="text-h1">
              {p.title}
            </h1>
            <p className="page-band__intro text-lead">{p.intro}</p>
          </div>
        </section>
        <div className="container projects-page">
          <RelanceoCard dict={dict} headingLevel={2} note={p.relanceoIsolation} />
          <AutomationDetails dict={dict} />
          <OtherProjects dict={dict} />
        </div>
      </main>
      <Footer locale={locale} dict={dict} alternates={ALTERNATES} />
    </>
  );
}

function AutomationDetails({ dict }: { dict: Dictionary }) {
  const a = dict.projects.automations;
  return (
    <section className="projects-page__section" aria-labelledby="automations-title">
      <div className="projects-page__head">
        <h2 id="automations-title" className="text-h3">
          {a.title}
        </h2>
        <p className="projects-page__intro text-muted">{a.intro}</p>
      </div>
      <ul role="list">
        {a.items.map((item) => (
          // Ancre `automation-<id>` : le lien de fin d'article mène à « Blog automatique »
          <li key={item.id} id={`automation-${item.id}`} className="row">
            <div className="row__aside">
              <h3 className="text-h4">{item.name}</h3>
              <p className="text-small text-muted">
                <span className="sr-only">{a.stackLabel} </span>
                {item.stack}
              </p>
            </div>
            <div className="row__main row__main--blocks">
              <div className="row__block">
                <p className="label">{a.problemLabel}</p>
                <p>{item.problem}</p>
              </div>
              <div className="row__block">
                <p className="label">{a.doesLabel}</p>
                <p>{item.does}</p>
              </div>
              <p className="text-small text-muted">{item.detail}</p>
              <Steps steps={item.steps} label={item.diagramLabel} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function OtherProjects({ dict }: { dict: Dictionary }) {
  const o = dict.projects.others;
  return (
    <section className="projects-page__section" aria-labelledby="others-title">
      <div className="projects-page__head">
        <h2 id="others-title" className="text-h3">
          {o.title}
        </h2>
      </div>
      <ul role="list">
        {o.items.map((item) => (
          <OtherProjectRow key={item.id} item={item} dict={dict} />
        ))}
      </ul>
    </section>
  );
}

// Ligne d'un projet : nom, statut en pastille, catégorie et stack à gauche ; texte, capture (seulement
// si une vraie capture existe) et lien « Voir ↗ » (seulement si le site est public) à droite.
function OtherProjectRow({ item, dict }: { item: OtherProject; dict: Dictionary }) {
  const o = dict.projects.others;
  return (
    <li className="row">
      <div className="row__aside">
        <h3 className="text-h4">{item.name}</h3>
        <p className="pill other__status">
          <span className="sr-only">{o.statusLabel} </span>
          {item.status}
        </p>
        <p className="text-small text-muted">{item.category}</p>
        <p className="text-small text-muted">
          <span className="sr-only">{o.tagsLabel} </span>
          {item.tags}
        </p>
      </div>
      <div className="row__main row__main--blocks">
        <p>{item.text}</p>
        {item.capture ? <ProjectFigure capture={item.capture} /> : null}
        {item.link ? (
          <ExternalLink className="link-strong other__link" href={item.link} newTab={dict.newTab}>
            {o.link}
            <span className="sr-only"> {item.name}</span>
          </ExternalLink>
        ) : null}
      </div>
    </li>
  );
}

// Capture sur plaque jaune pâle (DESIGN.md 4) : AVIF puis WebP, ratio fixé par width/height.
function ProjectFigure({ capture }: { capture: ProjectCapture }) {
  const srcSet = (ext: string) =>
    `${IMG}/${capture.base}-540.${ext} 540w, ${IMG}/${capture.base}-1080.${ext} 1080w`;
  const { width, height } = capture;
  return (
    <figure className="capture other__capture">
      <div className="capture__plate">
        <picture>
          <source type="image/avif" srcSet={srcSet("avif")} sizes={CAPTURE_SIZES} width={width} height={height} />
          <source type="image/webp" srcSet={srcSet("webp")} sizes={CAPTURE_SIZES} width={width} height={height} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={`${IMG}/${capture.base}-1080.webp`}
            width={width}
            height={height}
            alt={capture.alt}
            loading="lazy"
            decoding="async"
          />
        </picture>
      </div>
      <figcaption className="capture__caption">{capture.caption}</figcaption>
    </figure>
  );
}
