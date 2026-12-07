import type { Dictionary } from "@/i18n/dictionaries";

// Services (DESIGN.md 6.3) : sur papier, à la suite des Projets (sans rembourrage haut).
// Le bouton ouvre la popup de contact (data-contact), avec la section Contact en repli.
// Titre, intro et bouton secondaire à gauche, trois lignes à droite ; une colonne sous 960 px, dans cet ordre.
export function ServicesSection({ dict, contactId }: { dict: Dictionary; contactId: string }) {
  const s = dict.home.services;
  return (
    <section className="section section--flush-top" aria-labelledby="services-title">
      <div className="container split">
        <div className="split__head">
          <h2 id="services-title" className="text-h2">
            {s.title}
          </h2>
          <p className="split__intro text-muted">{s.intro}</p>
          <div className="split__cta">
            <a className="btn" href={`#${contactId}`} data-contact="">
              {s.cta}
            </a>
          </div>
        </div>
        <ul role="list">
          {s.items.map((item) => (
            <li key={item.title} className="row">
              <h3 className="service__title">{item.title}</h3>
              <p>{item.text}</p>
              <p className="text-small text-muted">{item.stack}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
