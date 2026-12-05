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

---

# Lot 2 : Projets (`/projects`, `/en/projects`)

Audit QA du 2026-12-05, commits de6b6fa et 1194a27 (branche redesign/v2), build de production sur le port 3145. Déjà couvert par la revue (non refait) : axe 0, aucun débordement à 390 et 1440, images chargées, console vide. Écarts connus non comptés : légendes Kibleo et PGS sans date ; colonne droite de la carte Relanceo plus longue d'environ 80 px.

## Scores Lighthouse mobile (3 passes, médiane)

| Page | Perf (3 passes) | Médiane | A11y | BP | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|---|
| `/projects` | 86 / 96 / 90 | **90** | 100 | 100 | 100 | 0,95 s | 0 | 221 à 560 ms |
| `/en/projects` | 91 / 92 / 94 | **92** | 100 | 100 | 100 | 0,93 s | 0 | 296 à 374 ms |

La performance varie surtout par le TBT (serveur local, machine de dev). À remesurer en production.

## Vérifié

- **Bascules** (390, 599, 600, 601, 959, 960, 961, 1440 px, FR et EN) : 0 débordement horizontal. Sous 960 px : bouton Menu, 0 lien dans l'en-tête, lignes de projets en 1 colonne, H1 40 px. Dès 960 px : 4 liens, lignes en 2 colonnes, H1 56 px. Bascule nette entre 959 et 960 ; 600 ne change que les espacements, aucune rupture.
- **Focus clavier** (Tab réel, `:focus-visible`) : contour plein 3 px sur lien d'évitement, logo, navigation, FR/EN, « Voir Relanceo en ligne », « Voir Kibleo ». Encre sur jaune et papier, jaune dans le pied de page encre. Ordre logique.
- **Survol réel** : bouton Relanceo (fond encre, texte jaune, 48 px de haut) passe à `rgb(28,26,20)` ; lien « Voir Kibleo » (44 px de haut) reste souligné, aucun changement visible (voir M-02).
- **Meta, OG, twitter (curl)** : titres et descriptions FR et EN identiques à CONTENT §6.1 (title 51 et 48 caractères, description 129 et 122). Canonical et `og:url` propres à chaque langue, hreflang fr, en et x-default, `og:locale` et alternate corrects, twitter `summary_large_image`.
- **Fidélité à CONTENT §6** : textes FR et EN conformes pour la bande, Relanceo (avec le paragraphe d'isolation, décidé), les 4 automatisations, les 4 « Autres projets », statuts, catégories, stack, légendes, libellés accessibles. Niveaux de titres conformes (H1, H2 Relanceo, H2 de blocs, H3 de lignes).
- **Liens** dans `<main>` : seulement `https://relanceo.cloud/` et `https://kibleo.com/`, en nouvel onglet avec libellé accessible. Aucun lien pour Manga Recap Studio, Mass Gain, PGS, Ad Studio.
- **Texte** : 0 tiret cadratin dans le HTML rendu (FR et EN), 0 « À COMPLÉTER », 0 « Soumyajit ».
- **Images** : 3 (Relanceo, Kibleo, PGS), chargées après défilement (`loading="lazy"` hors première), CLS 0, `alt` descriptif en FR et EN.
- **Test des 10 secondes** : réussi. H1, intro et carte Relanceo (pastille « SaaS, en production », problème, puces, stack, capture réelle) disent qu'il construit un SaaS en production, des automatisations n8n et IA et des apps, avec leur stack. Les statuts montrent les différents stades sans rien gonfler. Contact via navigation et pied de page.
- **Non-régression de `/`** (capture à 1440) : identique au lot 1 bis, bande jaune, hero, carte Relanceo qui chevauche, bouton « Tous les projets ».

## Non vérifié

Lecteur d'écran réel, Safari et Firefox, états vide et erreur de la liste (liste dans le code, états non atteignables), `prefers-reduced-motion`.

## Findings

### Bloquant
Aucun.

### À corriger
Aucun.

### Amélioration
- **M-01 Image OG** : `/projects` et `/en/projects` réutilisent `og-home-fr.png` et `og-home-en.png`. Acceptable ; une image OG dédiée serait un plus. Rôle : `visual-asset-curator`.
- **M-02 Survol faible** : « Voir Kibleo » reste souligné sans changement au survol, et le bouton Relanceo ne passe que de `#16140F` à `#1C1A14` (peu perceptible). Comparer à DESIGN §6. Rôle : `frontend-dev`.
- **M-03 Performance** : variance de 86 à 96, TBT jusqu'à 560 ms en local. Remesurer en production. Rôle : `ux-qa-auditor`.

## Verdict lot 2

Prêt : 0 bloquant, 0 à corriger, 3 améliorations. Serveur du port 3145 arrêté, fichiers temporaires uniquement dans le répertoire de session, aucun commit.

---

# Lot 3 : CV (`/resume`, `/en/resume`)

Audit QA du 2026-12-05, changements non commités de `redesign/v2`, build de production sur le port 3132 (arrêté ensuite). Spec : DESIGN §8, CONTENT §7. Écarts validés : pas de bio, section Formation, pas de Certifications. Connus et non comptés : PDF EN absent (`/Resume-Wilfried-NGUEGUIM-EN.pdf`), PDF FR ancien.

## Scores Lighthouse mobile (3 passes par page)

| Page | Perf (passes) | A11y | BP | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| `/resume` | 100 / 99 / 99 | 100 | 100 | 100 | 0,9 s | 0 | 80 à 130 ms |
| `/en/resume` | 100 / 100 / 99 | 100 | 100 | 100 | 0,9 s | 0 | 90 à 100 ms |

## Vérifié (preuve)

- **Rendus 1440, 960, 600, 390, 320 px, FR et EN** : `scrollWidth` = largeur de fenêtre partout, 0 élément qui dépasse, police mini 15 px, H1 56 px (>= 960) puis 40 px. Colonne de 680 px alignée avec l'en-tête ; bande jaune et pied de page encre identiques à Projets.
- **axe-core** (WCAG 2 A/AA, 2.1 AA, 2.2 AA, bonnes pratiques) à 1440 et 390, FR et EN : 0 violation, 0 incomplete.
- **Bouton de téléchargement** : texte visible « Télécharger mon CV (PDF) » + complément masqué « , en français » ; nom accessible « Télécharger mon CV (PDF), en français » (EN : « Download my resume (PDF), in English »), commence par le texte visible (WCAG 2.5.3), pas d'`aria-label`, 48 px de haut, attribut `download`.
- **Clavier** (Tab réel, 1440 FR/EN et 390) : ordre logique (lien d'évitement, logo, navigation, FR/EN, bouton CV, « Voir tous les projets », GitHub, pied de page). `:focus-visible` plein 3 px : encre sur bande jaune et papier, jaune `rgb(255,212,59)` dans le pied de page encre. À 390 : FR/EN avant « Menu » ; le menu s'ouvre (`aria-expanded=true`), Tab parcourt Projets, CV, Blog, Contact puis sort du panneau ; Échap ferme et rend le focus au bouton Menu.
- **Liens** : `/certifications` 308 vers `/resume`, `/en/certifications` 308 vers `/en/resume`. « Voir tous les projets » vers `/projects`, « See all projects » vers `/en/projects`. GitHub `https://github.com/jack0237`, `_blank`, nom « (nouvel onglet) ». Liens CV du pied de page et de l'Accueil : PDF FR sur `/` et `/resume`, PDF EN sur `/en` et `/en/resume`. Bascule FR/EN dans les deux sens correcte.
- **Texte** : 0 tiret cadratin, 0 « À COMPLÉTER », 0 « Soumyajit » sur les deux pages.
- **Non-régression** (axe à 1440 et 390, console sans erreur, 0 débordement) : `/`, `/en`, `/projects`, `/en/projects`, `/blog`, `/en/blog` : 0 violation. `.page-band` jaune (rembourrage bas 184 px bureau, 144 px mobile) intact sur Projets ; Blog reste en style hérité (lot 4), sans article pour le moment.

## Non vérifié

Lecteur d'écran réel, Safari, Firefox, `prefers-reduced-motion`, téléchargement effectif des PDF (EN absent).

## Findings

### Bloquant
Aucun.

### À corriger
- **Q3-01 Pied de page, lien CV coupé en pleine lettre à 320 et 360 px** (`src/site/components/Footer.tsx` et son CSS, `overflow-wrap: anywhere` sur le lien). À 320 px la colonne « CV » fait 80 px : « Télécharge / r mon CV / (PDF) », lien haut de 89 px (`docs/screenshots/v2/cv-fr-320.png`, bas de page) ; 96 px de large à 360. À 390 : 66 px, sans coupure de mot. Défaut présent sur toutes les pages. Cause : grille à 3 colonnes à 320 px. Rôle : `frontend-dev`. **Corrigé le 2026-12-05** : colonne CV (`.site-footer__cv`) sur toute la largeur sous 960 px ; lien sur une ligne à 320 px, rendu bureau inchangé (contrôle par capture).

### Amélioration
- **M-01 Colonne de 680 px à 1440 px** : moitié droite vide (conforme à DESIGN §8). À juger par `design-director`.
- **M-02 Date de Relanceo** : « Depuis septembre 2026 » est à droite du paragraphe, la ligne Automatisations n'a pas de date (prévu). Rôle : `design-director`.
- **M-03 Performance** : 99 à 100 en local, à confirmer en production.
- **M-04 PDF** : générer le PDF EN et remplacer le PDF FR avant mise en ligne, sinon le bouton EN et les liens `/en` mènent à un 404. Rôle : orchestrateur.

## Verdict lot 3

Prêt sous réserve de Q3-01 (mineur) : 0 bloquant, 1 à corriger, 4 améliorations. Captures ajoutées : `docs/screenshots/v2/cv-fr-600.png`, `cv-fr-320.png`, `cv-en-600.png`, `cv-en-320.png`. Aucun commit.
