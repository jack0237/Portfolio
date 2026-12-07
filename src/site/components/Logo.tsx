// Logo (DESIGN.md 7) : touche de clavier « J » vue de dessus, puis le mot « Jack0237 ».
// La touche est décorative ; le nom du lien est le mot visible suivi d'un complément lu seulement
// par les lecteurs d'écran (« Jack0237, retour à l'accueil »), pour que nom accessible et texte visible concordent.
// Variante « onInk » (pied de page) : touche jaune, face jaune foncé, « J » encre, mot papier.
export function Logo({ href, label, onInk = false }: { href: string; label: string; onInk?: boolean }) {
  return (
    <a className={onInk ? "brand brand--on-ink" : "brand"} href={href}>
      <span className="brand__key" aria-hidden="true">
        <span className="brand__face">J</span>
      </span>
      <span className="brand__word">Jack0237</span>
      <span className="sr-only">, {label}</span>
    </a>
  );
}
