// Logo (DESIGN.md 7) : touche de clavier « J » vue de dessus, puis le mot « Jack0237 ».
// La touche est décorative ; le lien porte « Jack0237, retour à l'accueil ».
// Variante « onInk » (pied de page) : touche jaune, face jaune foncé, « J » encre, mot papier.
export function Logo({ href, label, onInk = false }: { href: string; label: string; onInk?: boolean }) {
  return (
    <a className={onInk ? "brand brand--on-ink" : "brand"} href={href} aria-label={label}>
      <span className="brand__key" aria-hidden="true">
        <span className="brand__face">J</span>
      </span>
      <span className="brand__word">Jack0237</span>
    </a>
  );
}
