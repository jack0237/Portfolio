import type { Dictionary } from "@/i18n/dictionaries";
import { CONTACT_EMAIL, CONTACT_MAILTO, CV_PATH, SOCIALS } from "@/lib/site";
import { ExternalLink } from "@/site/components/ExternalLink";
import { Icon } from "@/site/components/Icon";

// Contact (DESIGN.md 5.1 et 5.5) : section de l'Accueil, pas de page dédiée ni de formulaire.
// « M'écrire » est le bouton principal de la zone ; l'adresse reste écrite en clair. Pas de téléphone.
export function ContactSection({ dict, id }: { dict: Dictionary; id: string }) {
  const c = dict.home.contact;
  return (
    <section id={id} className="section section--contact" aria-labelledby="contact-title">
      <div className="container">
        <div className="card contact">
          <h2 id="contact-title" className="text-h2">
            {c.title}
          </h2>
          <p className="contact__text">{c.text}</p>
          <div className="actions">
            <a className="btn btn--primary" href={CONTACT_MAILTO}>
              {c.cta}
            </a>
            <a className="btn" href={CV_PATH} download>
              <Icon name="download" />
              {c.cv}
              <span className="sr-only">{c.cvSuffix}</span>
            </a>
          </div>
          <ul className="inline-links contact__links" role="list" aria-label={c.profilesLabel}>
            <li>
              <a href={CONTACT_MAILTO}>{CONTACT_EMAIL}</a>
            </li>
            {SOCIALS.map((s) => (
              <li key={s.key}>
                <ExternalLink href={s.href} newTab={dict.newTab}>
                  {s.label}
                </ExternalLink>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
