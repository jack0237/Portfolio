import type { CvEducation, CvJob, CvProducts, Dictionary } from "@/i18n/dictionaries";
import { getDictionary } from "@/i18n/dictionaries";
import { CONTACT_EMAIL, CONTACT_MAILTO, SITE_URL, SOCIALS, cvPath, localePath, type Locale } from "@/lib/site";
import { ExternalLink } from "@/site/components/ExternalLink";
import { Footer } from "@/site/components/Footer";
import { Header } from "@/site/components/Header";
import { Breadcrumbs } from "@/site/components/JsonLd";
import "./resume.css";

const ALTERNATES = { fr: "/resume", en: "/en/resume" };
const GITHUB_URL = SOCIALS.find((s) => s.key === "github")!.href;
const LINKEDIN_URL = SOCIALS.find((s) => s.key === "linkedin")!.href;
/** Adresse affichée sans protocole ni barre finale (en-tête du PDF). */
const bare = (url: string) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

// Page CV (DESIGN.md 8, CONTENT.md 7) : bande jaune (H1, phrase, bouton primaire de téléchargement du PDF
// de la langue de la page), puis une colonne de 680 px : Expérience, Formation, Compétences, lien GitHub.
// Pas de bio, pas de téléphone, pas de section Certifications tant qu'il n'y en a aucune (BRIEF, lot 3).
// Contenu géré dans le code (dictionnaires FR/EN) : page statique, sans état de chargement, vide ni erreur.
// Intertitres : h2 affichés en taille h3 (DESIGN 8, règle commune).
export function ResumePage({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const r = dict.resume;
  return (
    <>
      <Breadcrumbs locale={locale} name={r.title} path={ALTERNATES[locale]} />
      <Header locale={locale} dict={dict} alternates={ALTERNATES} current="resume" />
      <main id="main" tabIndex={-1}>
        <PrintHead role={dict.footer.role} />
        <section className="band page-band" aria-labelledby="page-title">
          <div className="container">
            <h1 id="page-title" className="text-h1">
              {r.title}
            </h1>
            <p className="page-band__intro text-lead">{r.intro}</p>
            <div className="actions page-band__actions">
              <a className="btn btn--primary" href={cvPath(locale)} download>
                {r.download}
                <span className="sr-only">{r.downloadSuffix}</span>
              </a>
            </div>
          </div>
        </section>
        <div className="container cv">
          <Experience dict={dict} locale={locale} />
          <Education dict={dict} />
          <Skills dict={dict} />
          <p className="cv__github">
            <ExternalLink className="link-strong" href={GITHUB_URL} newTab={dict.newTab}>
              {r.github}
            </ExternalLink>
          </p>
        </div>
      </main>
      <Footer locale={locale} dict={dict} alternates={ALTERNATES} />
    </>
  );
}

// En-tête du PDF (scripts/cv-pdf.mjs imprime cette page) : masqué à l'écran, affiché à l'impression,
// où la bande, l'en-tête et le pied du site sont masqués. Le téléphone n'est jamais dans la page :
// le script le place dans l'élément vide `data-cv-phone` de la copie qu'il imprime.
function PrintHead({ role }: { role: string }) {
  return (
    <div className="cv-print">
      <p className="cv-print__name">Wilfried NGUEGUIM</p>
      <p className="cv-print__role">{role}</p>
      <ul className="cv-print__contacts" role="list">
        <li>
          <a href={CONTACT_MAILTO}>{CONTACT_EMAIL}</a>
        </li>
        <li data-cv-phone="" />
        <li>
          <a href={SITE_URL}>{bare(SITE_URL)}</a>
        </li>
        <li>
          <a href={GITHUB_URL}>{bare(GITHUB_URL)}</a>
        </li>
        <li>
          <a href={LINKEDIN_URL}>{bare(LINKEDIN_URL)}</a>
        </li>
      </ul>
    </div>
  );
}

function Experience({ dict, locale }: { dict: Dictionary; locale: Locale }) {
  const e = dict.resume.experience;
  return (
    <section className="cv__section" aria-labelledby="experience-title">
      <h2 id="experience-title" className="text-h3 cv__title">
        {e.title}
      </h2>
      <ul role="list">
        {e.items.map((item) =>
          item.kind === "job" ? (
            <JobRow key={item.id} job={item} stackLabel={dict.resume.stackLabel} />
          ) : (
            <ProductsRow
              key={item.id}
              block={item}
              stackLabel={dict.resume.stackLabel}
              linkLabel={e.projectsLink}
              linkHref={localePath(locale, "/projects")}
            />
          )
        )}
      </ul>
    </section>
  );
}

/** Intitulé (H3) et organisme à gauche, dates à droite au bureau (sous l'organisme en mobile). */
function EntryHead({ title, org, dates }: { title: string; org: string; dates: string }) {
  return (
    <div className="cv-entry__head">
      <div>
        <h3 className="cv-entry__title">{title}</h3>
        <p className="cv-entry__org">{org}</p>
      </div>
      <p className="cv-entry__dates text-small text-muted">{dates}</p>
    </div>
  );
}

function Stack({ label, value }: { label: string; value: string }) {
  return (
    <p className="cv-entry__stack text-small text-muted">
      <span className="cv-entry__stack-label">{label}</span> {value}
    </p>
  );
}

function JobRow({ job, stackLabel }: { job: CvJob; stackLabel: string }) {
  return (
    <li className="row cv-entry">
      <EntryHead title={job.title} org={job.org} dates={job.dates} />
      <ul className="bullets" role="list">
        {job.bullets.map((b) => (
          <li key={b}>{b}</li>
        ))}
      </ul>
      <Stack label={stackLabel} value={job.stack} />
    </li>
  );
}

// « Produits et automatisations » : H3 commun, une ligne par produit (dates éventuelles, texte, stack),
// lien interne vers la page Projets.
function ProductsRow({
  block,
  stackLabel,
  linkLabel,
  linkHref,
}: {
  block: CvProducts;
  stackLabel: string;
  linkLabel: string;
  linkHref: string;
}) {
  return (
    <li className="row cv-entry">
      <h3 className="cv-entry__title">{block.title}</h3>
      <ul className="cv-products" role="list">
        {block.items.map((p) => (
          <li key={p.id} className="cv-products__item">
            {/* Dates d'abord (lues avant le texte, comme sous l'organisme d'un poste), à droite au bureau */}
            {p.dates ? <p className="cv-entry__dates text-small text-muted">{p.dates}</p> : null}
            <div className="cv-products__text">
              <p>{p.text}</p>
              <Stack label={stackLabel} value={p.stack} />
            </div>
          </li>
        ))}
      </ul>
      <a className="link-strong cv-entry__link" href={linkHref}>
        {linkLabel}
      </a>
    </li>
  );
}

function Education({ dict }: { dict: Dictionary }) {
  const ed = dict.resume.education;
  return (
    <section className="cv__section" aria-labelledby="education-title">
      <h2 id="education-title" className="text-h3 cv__title">
        {ed.title}
      </h2>
      <ul role="list">
        {ed.items.map((item: CvEducation) => (
          <li key={item.id} className="row cv-entry">
            <EntryHead title={item.title} org={item.org} dates={item.dates} />
          </li>
        ))}
      </ul>
    </section>
  );
}

// Compétences (DESIGN 8) : liste de définitions à filets comme la Stack de l'Accueil, mais sur papier
// (libellé Mona 600 encre), texte seul, sans niveaux.
function Skills({ dict }: { dict: Dictionary }) {
  const s = dict.resume.skills;
  return (
    <section className="cv__section" aria-labelledby="skills-title">
      <h2 id="skills-title" className="text-h3 cv__title">
        {s.title}
      </h2>
      <dl>
        {s.groups.map((g) => (
          <div key={g.label} className="row row--tight row--def">
            <dt className="label cv-skills__label">{g.label}</dt>
            <dd>{g.tools}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
