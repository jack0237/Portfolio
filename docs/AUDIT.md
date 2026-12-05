# AUDIT.md : QA du lot 1 bis (Accueil `/` et `/en`, charte « Jaune signal »)

Date : 2026-12-05. Branche `redesign/v2`, commit `88002bb`. Build de production, `next start` sur le port 3139 (arrêté ensuite). Remplace l'audit du lot 1.

Historique : lot 1 (`530adee`) : 0 bloquant, perf mobile 79 à 82 (une passe), 2 à corriger (A-01 perf, A-02 lien d'article EN), remplacé par cet audit.

## Verdict : prêt, aucun bloquant, aucun à corriger

## Lighthouse mobile (3 passes par page, médiane retenue, headless local)

| Page | Perf (passes) | Médiane | A11y | Bonnes pratiques | SEO | LCP | CLS | TBT (médian) |
|---|---|---|---|---|---|---|---|---|
| `/` | 86 / 98 / 94 | **94** | 100 | 100 | 100 | 1,0 s | 0 | 290 ms |
| `/en` | 90 / 88 / 92 | **90** | 100 | 100 | 100 | 1,0 s | 0 | 430 ms |

Le lot précédent donnait 79 à 82 en une passe : gain net (A-01 résolu, TBT de 720 à 940 ms descendu à 290 à 430 ms). La variance entre passes est forte (86 à 98) : machine chargée, le TBT bouge de 180 à 570 ms.

## Vérifié (avec preuve)

- **Bascules** (390, 599, 600, 601, 959, 960, 961, 1440 px, `/` et `/en`) : 0 débordement horizontal partout. Sous 960 px : bouton Menu visible, 0 lien de navigation dans l'en-tête, sections en 1 colonne ; à 960 px et plus : menu masqué, 4 liens, grilles en 2 colonnes. Bascule nette entre 959 et 960. À 600 px le seuil ne change que les espacements (`tokens.css`), aucune rupture de mise en page.
- **axe-core 4.x** (WCAG 2 A/AA, 2.1 AA, 2.2 AA, bonnes pratiques) à 1440 px sur `/` : 0 violation. À 390 et 1440 px sur `/` et `/en` : 0 violation (première passe). 1 « incomplete » `color-contrast` sur le titre « Projets » (fond partiellement recouvert par la carte qui déborde de la bande jaune) : calculé à la main, encre `#16140F` sur jaune `#FFD43B` = 12,9:1, conforme.
- **Survol en rendu réel** (souris au centre, `:hover` confirmé) : bouton primaire fond `rgb(58,54,44)` (`#3A362C`, jaune dessus) ; bouton secondaire fond encre, texte jaune ; liens de navigation et de pied de page soulignés au survol. Conforme à DESIGN.md §6. Cibles des boutons : 48 px de haut.
- **Focus clavier** (`:focus-visible`) : contour plein de 3 px sur tous les éléments testés (logo, navigation, FR/EN, CTA, profils, e-mail, liens de projets). Encre `rgb(22,20,15)` sur la bande jaune et le papier, jaune `rgb(255,212,59)` sur le pied de page encre : la redéfinition locale de `--color-focus` fonctionne.
- **Test des 10 secondes** : en 1440 px, le premier écran donne qui (H1 « Wilfried NGUEGUIM » + métier), quoi (phrase de valeur, pastille de disponibilité), preuve (Relanceo en capture réelle sur plaque jaune pâle, qui déborde sur le papier) et contact (« Me contacter », e-mail et profils dans le hero, bandeau Contact jaune, pied de page). Aucune lecture nécessaire pour comprendre l'offre. Réussi.
- **Texte** : 0 tiret cadratin, 0 « À COMPLÉTER », 0 « Soumyajit » dans le HTML rendu de `/` et `/en`.
- **Charte** : 2 bandes jaunes (haut et Contact), 1 section encre (Stack) plus le pied de page, conforme à la règle « deux bandes au plus ». Pas de dégradé, de néon ni de grille décorative.

## Non vérifié

- Lecteur d'écran réel, Safari, Firefox. États vide et erreur de l'API (non simulés, reportés de l'audit précédent).
- Contrastes seulement mesurés par axe et par calcul des tokens, pas pixel par pixel sur les captures.

## Findings

### Bloquant
Aucun.

### À corriger
Aucun. (A-01 résolu. A-02, lien d'article de l'accueil EN vers `/blog/<id>` : non re-testé dans ce lot, reste à trancher avec `design-director`.)

### Amélioration
Hors les trois remarques déjà connues de la revue (lien CV du pied de page à 1440 px, vide sous la capture Relanceo, images OG) :
- **M-01 Variance de performance** : 86 à 98 selon la passe, TBT jusqu'à 570 ms sur la première passe. Refaire une mesure en production sur le vrai hébergement avant la mise en ligne. Rôle : `ux-qa-auditor`.
- **M-02 Hors périmètre** (lots suivants) : `/blog` et `/en/blog` avaient 1 violation `color-contrast`, anciens titres des pages héritées. Non re-mesuré ici.
- **M-03** « Mise à jour : 5 décembre 2026 » dans le pied de page : confirmer que la date est calculée.

## Remise en état
Serveur arrêté (port 3139 libre). Scripts temporaires uniquement dans le répertoire de session. Seul `docs/AUDIT.md` est modifié, aucun commit.
