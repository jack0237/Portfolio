import type { Dictionary } from "@/i18n/dictionaries";

// Services (DESIGN.md 5.1) : titre, intro et bouton secondaire à gauche, trois lignes à droite.
// Sous 960 px, le bouton passe après la liste (zones de grille, l'ordre du DOM reste celui de lecture).
export function ServicesSection({ dict, contactId }: { dict: Dictionary; contactId: string }) {
  const s = dict.home.services;
  return (
    <section className="section" aria-labelledby="services-title">
      <div className="container">
        <div className="section__body split split--services">
          <div className="split__head">
            <h2 id="services-title" className="text-h2">
              {s.title}
            </h2>
            <p className="split__intro text-muted">{s.intro}</p>
          </div>
          <ul className="rows rows--flush split__main" role="list">
            {s.items.map((item) => (
              <li key={item.title} className="row row--stack">
                <h3 className="text-h3 row__title">{item.title}</h3>
                <p>{item.text}</p>
                <p className="text-small text-muted">{item.stack}</p>
              </li>
            ))}
          </ul>
          <div className="split__cta">
            <a className="btn" href={`#${contactId}`}>
              {s.cta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
