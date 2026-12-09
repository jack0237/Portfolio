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

---

# Lot 4 : Blog et article (`/blog`, `/en/blog`, `/blog/[id]`)

Audit QA du 2026-12-05, changements non commités de `redesign/v2`. Build de production sur le port 3132, deux états : (A) vraie API (liste vide) ; (B) `NEXT_PUBLIC_API_URL` sur une fausse API locale (3 articles : FR long avec code, citation, listes, tableau et script ; EN ; FR avec images, liens et titres pièges). Spec : DESIGN §8, CONTENT §8 et §2.5. Serveurs arrêtés, `.next` reconstruit contre la vraie API (aucune trace de la fausse API dans `.next/server/app/blog.html`).

## Scores Lighthouse mobile (3 passes, headless local)

| Page | Perf | A11y | BP | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| `/blog` vide (A) | 100 / 100 / 100 | 100 | 100 | 100 | 0,9 s | 0 | 60 à 70 ms |
| `/blog` remplie (B) | 100 / 100 / 100 | 100 | 100 | 100 | 0,9 s | 0 | 60 ms |
| Article FR long (B) | 100 / 100 / 100 | 100 | 100 | 100 | 0,9 s | 0 | 70 à 80 ms |
| Article EN (B) | 100 / 100 / 100 | 100 | 100 | 100 | 0,9 s | 0 | 60 à 80 ms |

## Vérifié (preuve)

- **Rendus 1440, 960, 600, 390, 320 px** (liste vide FR/EN, liste remplie FR/EN, article FR, article EN, article piège) : `scrollWidth` = largeur de fenêtre partout, 0 élément qui dépasse hors `pre` et tableaux défilants, H1 de liste 56 puis 40 px, H1 d'article 48 puis 36 px (titre de 140 caractères : 3 lignes à 1440, 8 lignes à 390, 467 px de haut à 320, sans coupure ni débordement). Police mini 14 px (sélecteur FR/EN, prévu au DESIGN). Captures : `docs/screenshots/v2/blog-*` (`-demo` = fausse API, aucune image tierce dedans).
- **axe-core** (WCAG 2 A/AA, 2.1, 2.2 AA, bonnes pratiques) à 1440 et 390 sur les 6 pages : 0 violation. Les « incomplete » `color-contrast` des articles ne portent que sur les flèches `aria-hidden` « ← » (faux positifs).
- **Contrastes** : méta de la bande `rgb(22,20,15)` sur jaune `#FFD43B` ; note de fin d'article `rgb(87,83,74)` 15 px sur papier (> 7:1) ; corps et liens encre.
- **Clavier** (Tab réel, 1440 et 390) : ordre logique ; « ← Tout le blog », liens du corps, `pre`, tableau, retour, lien du procédé, pied de page. Focus plein 3 px (encre, jaune sur le pied encre) sur chaque élément, y compris `pre` (`blog-article-fr-390-focus-pre-demo.png`). `pre` : flèche droite le fait défiler (40 sur 655 px après un appui). Tableau : atteignable ; à 320 px il tient sans défiler (280 sur 280 px).
- **Sécurité du corps Markdown** : `<script>` absent du DOM ; `javascript:`, `data:`, `VBScript:`, `//hôte` retirés (texte seul) ; image http et image `//` et `data:` retirées, seules les images https restent, `referrerPolicy=no-referrer`, chargement différé ; liens externes `rel="noopener noreferrer nofollow ugc"`, internes sans `rel` ; `/\evil` devient `/%5Cevil.example` (même origine, inoffensif). Un `# Titre` identique au titre (casse et espaces près) est retiré ; un autre `#` devient h2 ; hiérarchie H1, H2, H3 sans saut.
- **Statuts HTTP** : `/blog`, `/en/blog` 200 ; `/blog/<id>` 200 (3 articles) ; `/blog/nope` 404 ; `/blog/%E0%A4%A` 404 ; `/blog/%ZZ` 404 ; `/blog/<id>%00` 404 ; `/blog/<id>/` 308 ; `/en/blog/x` 404. Même statuts avec la vraie API. 404 : `noindex`. Bascule FR/EN de la liste : `/blog` et `/en/blog` dans les deux sens, `hreflang` fr, en et x-default corrects. Lien du procédé : `/projects#automation-blog` et `/en/projects#automation-blog` (ancre présente). Sitemap : 3 articles listés en (B).
- **Métadonnées d'un article** : `<title>` « titre | Jack0237 », canonical `/blog/<id>`, `og:type=article`, `published_time`, `og:locale` selon `lang`, image de partage du site (ou couverture https), `twitter:summary_large_image`. JSON-LD `BlogPosting` valide : `headline`, `datePublished` ISO, `author` et `publisher` en `@id` de la Person, `inLanguage`, `mainEntityOfPage`, `keywords` sans `#`. `<article lang>` = langue de l'article, cadre en français.
- **Texte** : 0 tiret cadratin, 0 « À COMPLÉTER », 0 « Soumyajit » sur toutes les pages du lot (hors contenu API).
- **Non-régression** (axe 1440 et 390, console sans erreur, 0 débordement), vide et rempli : `/`, `/en` (3 articles de l'Accueil, titres en h3, liens `/blog/<id>`), `/projects`, `/resume` : 0 violation. `/` et `/en` : `color-contrast` en « incomplete » déjà présent avant le lot.

## Non vérifié

Lecteur d'écran réel, Safari, Firefox, `prefers-reduced-motion` (le lot n'ajoute ni animation ni transition), rendu d'une image distante réelle dans le corps (aucune image tierce chargée dans les captures), revalidation ISR et `revalidateTag` sur un article publié après le build, API en panne en cours d'ISR.

## Findings

### Bloquant
Aucun.

### À corriger
Aucun.

### Amélioration
- **Q4-01 `description` et `og:description` d'article mal formées** (`src/app/(fr)/blog/[id]/page.tsx`, `describe()`). Le texte aplatit le Markdown sans séparateur : « Pourquoi automatiser la relance Une facture impayée… » (le titre de section colle à la phrase), et le `# Titre` répété en tête est conservé : article piège `/blog/1763913600000` donne « trois AUTOMATISATIONS simples pour une petite entreprise Voici trois… Images : Liens :… » (restes de lignes dont les liens et images ont été retirés). Preuve : `curl /blog/<id> | grep description`. Piste : retirer le H1 identique au titre et les lignes vides de contenu, prendre le premier paragraphe. Rôle : `frontend-dev`.
- **Q4-02 `<title>` d'article très long** : le titre du faux article (140 caractères) donne un `<title>` de 150 caractères, coupé dans les résultats de recherche (SEO 2.2 : environ 60). Les titres de l'automate peuvent être longs. Piste : tronquer le `<title>` (pas le H1) vers 60 caractères. Rôle : `frontend-dev` ou `seo`.
- **Q4-03 Article anglais ouvert depuis `/en/blog`, cadre en français** : `/blog/<id>` n'existe qu'en FR (décision SEO 2.6) ; le lecteur venu de `/en/blog` voit l'en-tête, « Tout le blog », la note de fin et le pied de page en français, et « Tout le blog » le ramène à `/blog`. Le sélecteur FR/EN mène à la liste. Écart connu de la décision, mais à valider par l'utilisateur ; piste : lien de retour et lien du procédé vers `/en/...` quand le visiteur vient de la liste EN (impossible sans paramètre), ou accepter. Rôle : `design-director` et orchestrateur.
- **Q4-04 `aria-label` des liens de liste dans la langue du cadre sous un `lang` d'article** (`PostList.tsx`) : « Read the article: Automatiser la relance… » sur un lien `lang="fr"` (et « Lire l'article : Self-hosting… » sur `lang="en"`) : la voix de synthèse lira le préfixe avec la langue du titre. Piste : poser `lang` sur le lien du cadre ou un `span` `sr-only` avec le préfixe. Rôle : `frontend-dev` (priorité basse, cas des articles de langue différente).
- **Q4-05 `pre` et tableau défilants sans nom ni rôle** : focusables (conforme axe) mais annoncés comme groupe sans libellé. Piste : `role="region"` et `aria-label` (« Extrait de code », « Tableau »), à n'ajouter que si le lecteur d'écran confirme le besoin. Rôle : `frontend-dev`.
- **Q4-06 Titres de l'automate en majuscules** (connu, tâche n8n séparée) : un `TITRE EN MAJUSCULES` s'affichera tel quel en H1 et dans la liste ; pas de test ici faute d'article réel. Rôle : orchestrateur.

## Remise en état
Serveurs 3132 et fausse API 4130 arrêtés ; `npm run build` final contre la vraie API ; fichiers temporaires dans le répertoire de session ; captures `blog-*` ajoutées (liste, article FR, article EN en 5 largeurs avec suffixe `-demo`, focus `pre` à 390). Aucun commit, aucun autre fichier du dépôt modifié.

## Verdict lot 4
Prêt : 0 bloquant, 0 à corriger, 6 améliorations (Q4-03 à faire valider par l'utilisateur).

---

# Popup de contact (hors lot, demande du 2026-12-06)

Audit QA du 2026-12-06, changements non commités de `redesign/v2`. Build de production sur le port 3139, deux états : (A) sans `RESEND_API_KEY` ; (B) clé factice et faux Resend (`NODE_OPTIONS=--require`, le script du développeur) pour le succès, la charge utile et le 429 réel. Chrome piloté par playwright-core, axe-core 4.x, Lighthouse mobile (3 passes). Spec : BRIEF « Popup de contact », DESIGN §5, CONTENT §9. Serveur 3139 arrêté en fin d'audit.

## Scores Lighthouse mobile `/` (3 passes, headless local, état B)

| Page | Perf | A11y | BP | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| `/` | 100 / 100 / 100 | 100 | 100 | 100 | 0,9 s | 0 | 60 ms |

Aucune régression (le lot 1 était à 90-94 en perf, 100 ailleurs ; la popup est un `<dialog>` fermé au chargement).

## Vérifié (preuve)

- **Déclencheurs** : sur `/` et `/en`, les 4 (hero, Services, « M'écrire », pied de page) ouvrent une seule popup, focus initial sur Nom, URL inchangée, puis fermeture par Échap, voile, bouton Fermer : le focus revient chaque fois au déclencheur exact. Lien Contact du pied de page sur `/projects`, `/resume`, `/blog`, `/blog/nope` (404 d'article) et `/en/projects`, `/en/resume`, `/en/blog` : ouvre la popup (titre FR ou EN selon la page), un seul `<dialog>` par page, console vide. Ctrl+clic : non intercepté.
- **Sans JavaScript** : popup absente (`display: none`) ; les liens restent visibles et fonctionnent : `#contact` (hero, Services), `mailto:jasonngueguim@gmail.com` (« M'écrire », dans la section Contact elle-même), `/#contact` ou `/en#contact` (pied de page, mène à la section).
- **Clavier** : Tab et Maj+Tab restent dans la popup, l'arrière-plan est inerte, Échap ferme même depuis le textarea, le focus revient au bouton du hero. Ordre : Fermer, Nom, E-mail, Message, Envoyer. Contour plein de 3 px sur chaque arrêt, y compris Envoyer (`contact-fr-1440-clavier-envoyer.png`) et Fermer (`-clavier-fermer.png`). Page derrière : la molette ne la fait pas défiler.
- **Validation (FR)** : les 6 messages de CONTENT §9.3 sont mot pour mot (espace insécable dans « 5 000 »). Envoi vide : 3 erreurs, `aria-invalid="true"` x3, `aria-describedby` vers l'erreur (le message cite d'abord l'aide puis l'erreur), focus sur Nom ; avec Nom valide et e-mail invalide : focus sur E-mail, `aria-invalid` retiré de Nom ; message de 5 001 caractères : focus sur Message. L'erreur disparaît dès que le champ devient valide. Erreurs en `rgb(180 35 24)` 15 px.
- **États** : (1) envoi avant 3 s : 400 TOO_FAST, alerte `role="alert"` avec lien `mailto:`, champs conservés ; (2) sans clé : 503, même alerte ; (3) pendant l'envoi : « Envoi… » et `aria-disabled="true"`, double clic et Entrée répétés = 1 seul POST ; (4) réseau coupé : alerte ; (5) succès (faux Resend) : le formulaire est remplacé par `role="status"` focalisé, « Message sent / Thank you… » (EN), bouton Fermer, charge utile `reply_to` = e-mail du visiteur, réouverture avec formulaire vide ; (6) 429 réel au 6e envoi (5 par 10 minutes) : texte « rateLimited » exact avec lien `mailto:`. API : GET 405, mauvais type 415, JSON invalide 400, e-mail `a,b@c.fr` 400, corps de 20 Ko 413, champ piège rempli 200 muet.
- **Mise en page** : 1440, 960, 600, 390, 320 px en FR et EN, plus 390x600, 720x450 (zoom 200 % d'un 1440x900), 640x360 (zoom 200 % d'un 1280x720) et 320x256 (zoom 400 %) : boîte toujours entre 16 px du haut et `hauteur - 16`, largeur 560 (ou `100% - 32`), contenu qui défile dans la boîte, Envoyer atteignable, 0 débordement horizontal (popup et page), vérifié aussi avec les erreurs et l'alerte affichées. Captures : `docs/screenshots/v2/contact-*`.
- **Charte** : bordure encre 2 px, rayon 6, `box-shadow: none`, `animation-name: none`, aucune transition sur la boîte, voile `rgb(22 20 15 / 0.6)`, champs fond blanc 48 px de haut, texte 17 px (aussi le textarea), bordure encre 2 px, bouton Fermer 44x44, Envoyer 48 px, textarea redimensionnable en hauteur, titre Bricolage 700 32 px, libellés Mona 600 15 px, confidentialité 15 px gris `rgb(87 83 74)`, champ piège à `left: -10000px`, `tabindex="-1"`.
- **axe** (WCAG 2 A/AA, 2.1, 2.2 AA, bonnes pratiques), popup ouverte puis avec erreurs, à 1440 et 390 sur `/`, `/en`, `/projects` : 0 violation, 0 incomplete. États succès et échec à 390 : 0 violation.
- **Régressions** : en-tête et menu mobile (FR et EN) sans Contact (Projets, CV, Blog). axe sur `/`, `/en`, `/projects`, `/en/projects`, `/resume`, `/en/resume`, `/blog`, `/en/blog`, `/blog/nope` à 1440 et 390 : 0 violation ; 0 débordement, console sans erreur. Seul « incomplete » : `color-contrast` sur `/` et `/en`, déjà connu avant la popup (titre « Projets » sur la bande jaune, voir lot 1).
- **Texte public** : 0 tiret cadratin et 0 numéro de téléphone dans le DOM rendu de ces 9 pages (popup incluse) et dans `contactDialog.*` des deux langues, qui reprend CONTENT §9.

## Non vérifié

Lecteur d'écran réel (annonces `role="alert"` et `role="status"`), Safari et iOS (zoom automatique des champs, `dialog` en WebKit), Firefox, `prefers-reduced-motion`, vrai Resend et en-têtes `x-real-ip` sous Vercel (limite par IP testée avec l'IP « unknown » en local), réception réelle de l'e-mail, Tab qui sort vers l'interface du navigateur (non observable en headless : le focus passe par le document avant de revenir à Fermer).

## Findings

### Bloquant
Aucun.

### À corriger
Aucun.

### Amélioration
- **QC-01 Bande de 15 px non voilée sur le bord droit avec barre de défilement classique** (`src/app/globals.css`, `html:has(.contact-dialog:modal) { scrollbar-gutter: stable }`). Popup ouverte à 1440 px, la place réservée à la barre reste claire, le voile ne la couvre pas (`contact-fr-1440.png`, bord droit). Sans effet avec les barres superposées (macOS, mobile). Piste : accepter, ou fond de `html` assombri pendant l'ouverture. Rôle : `frontend-dev` (priorité basse).
- **QC-02 Alerte d'échec dans une région `role="alert"` masquée tant qu'elle est vide** (`ContactDialog.tsx`, `.contact-form__alert:empty { display: none }`). Une région qui passe de `display: none` à visible avec son texte n'est pas toujours annoncée par les lecteurs d'écran ; la région « à lire » devrait exister dans l'arbre avant le texte. Non testable sans lecteur d'écran. Piste : garder la région rendue (vide, hauteur nulle) au lieu de `display: none`. Rôle : `frontend-dev`. **Corrigé le 2026-12-06** : région vide gardée rendue, hors flux (`position: absolute`), écart de la grille inchangé (20 px mesurés), alerte remplie de nouveau dans le flux.
- **QC-03 Un visiteur rapide peut recevoir l'erreur « n'a pas pu partir » à tort** : `startedAt` est posé à la première ouverture du brouillon, et un envoi sous 3 s (autoremplissage du navigateur puis Entrée) donne 400 TOO_FAST, présenté comme une panne réseau. Le second essai passe (champs conservés). Piste : accepter, ou compter le délai à partir de la première saisie. Rôle : `frontend-dev` ou orchestrateur.
- **QC-04 Écarts de périmètre à connaître** : (a) les pages hors routes (`/zzz`, `/en/blog/x`) servent la 404 globale, sans pied de page, donc sans lien Contact ni popup (cohérent, pas de déclencheur) ; (b) aucune page autre que l'Accueil n'a de lien « Me contacter » dans son corps (DESIGN §5 en cite « des autres pages »), seul le pied de page ouvre la popup ; (c) l'e-mail reçu est toujours en français, quelle que soit la langue de la page (la langue est indiquée dans le corps). Rôle : orchestrateur.

## Remise en état
Serveur 3139 arrêté ; `.next` laissé tel que construit (aucune fausse clé n'y est écrite : les variables étaient dans l'environnement du processus) ; scripts et axe/lighthouse dans le répertoire de session. Captures `contact-*` remplacées ou ajoutées dans `docs/screenshots/v2/`. Aucun fichier de code modifié, aucun commit.

## Verdict popup de contact
Prêt : 0 bloquant, 0 à corriger, 4 améliorations. À faire hors QA avant mise en ligne : poser `RESEND_API_KEY` dans Vercel et envoyer un vrai message de bout en bout.

---

# Logo Bloc (hors lot, demande du 2026-12-07)

Audit QA du 2026-12-07, changements non commités de `redesign/v2` (logo en-tête et pied de page, favicons, icônes, OG). Build de production sur le port 3139 (arrêté à la fin), Chrome piloté par playwright-core, axe-core 4.x, Lighthouse mobile (3 passes). Specs : DESIGN §7 et §9 (asset n° 4), `docs/directions/logo/kit/GUIDE.md`, BRIEF « Logo ». Captures : `docs/screenshots/v2/logo-qa-*`.

## Scores Lighthouse mobile `/` (3 passes, headless local)

| Page | Perf | A11y | BP | SEO | FCP | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|---|
| `/` | 100 / 100 / 100 | 100 | 100 | 100 | 1,1 s | 1,1 s | 0 | 50-60 ms |

Pas de régression (référence : 96-98 avec FCP 1,1 s). HTML de `/` : 90 Ko brut, 16 Ko gzip.

## Vérifié (preuve)

- **Largeurs** : 1440, 960, 600, 390, 360, 340, 339, 320 px, FR et EN, sur `/`, `/projects`, `/resume`, `/blog` (et équivalents `/en/...`) : 0 débordement horizontal (`scrollWidth` = largeur) ; Menu (sous 960 px) et FR / EN dans le viewport, bord droit du Menu à `largeur - 20` ; nom du lien « Jack0237, retour à l'accueil » / « Jack0237, back to home » sur chaque page.
- **Tailles** : mot 22 px de haut (138,9 px de large) de 1440 à 360 px, 18 px (113,6 px) à 340 px et dans le pied de page sous 360 px ; à 339 et 320 px, l'en-tête montre le symbole seul (24 px, mot en `display: none`), pied de page avec le mot. Cible du lien : 44 px de haut, 24 px de large au minimum (WCAG 2.5.8).
- **Couleurs** (pixels du rendu 2x) : en-tête `#16140F` sur `#FFD43B` (12,9:1) ; pied de page : J `#FFD43B` (12,9:1 sur l'encre), mot `#F7F5EE` (16,9:1), rien d'autre.
- **Netteté** : rendu à 1x et 2x (1440, 390, 320) regardé agrandi : contours nets, 0 distinct de O, J crochu lisible, symbole 24 px net à 320 px.
- **Nom accessible** : arbre d'accessibilité = `link "Jack0237, retour à l'accueil"`, commence par le mot affiché ; SVG `aria-hidden`, `focusable=false` (3 sur 3). Pas de tiret cadratin dans `logoAria` ni dans le rendu de `/` et `/en`.
- **Focus** : contour plein de 3 px, décalage 3 px, `:focus-visible` : encre sur la bande jaune (12,9:1), jaune sur le pied de page (12,9:1) ; vu sur le mot (1440 et 390) et sur le symbole (320).
- **Survol** : filet de 2 px sous le logo, en `currentColor` (encre en-tête, papier pied de page), sans changement de couleur.
- **Zoom** : 200 % (720x450 et 640x360) : mot 22 px, 0 débordement, Menu à 32 px du bord ; 400 % (320x225) : symbole seul, 0 débordement.
- **Icônes** : `<link rel=icon>` x3 (`/favicon.ico` sizes any, `/icon.svg`, `/icon-32.png`), `apple-touch-icon` 180, `rel=manifest`, `theme-color #FFD43B`. En 200 : `favicon.ico` (`image/x-icon`, 16, 32, 48 px en PNG), `icon.svg` (`image/svg+xml`), `icon-32.png`, `apple-touch-icon.png` (180, plein), `icon-192.png`, `icon-512.png` (coins transparents), `icon-512-maskable.png` (J dans 143-368 px, zone sûre 80 % respectée) tous `image/png` aux bonnes dimensions ; lus un à un : J jaune sur encre, coupes 16 et 32 nettes. Manifeste `application/manifest+json` valide (icônes 192, 512, 512 maskable, `theme_color #FFD43B`, `background_color #F7F5EE`).
- **OG** : `og:image` et `twitter:image` pointent vers `og-home-fr.png` (FR) et `og-home-en.png` (EN) : 1200x630, 70,9 Ko chacun (limite 200 Ko), servis en 200 `image/png`. Textes lus : logo Jack0237, « Wilfried NGUEGUIM », « Dev full-stack & automatisation IA » / « Full-stack & AI automation developer », « jack0237.com » ; 0 tiret cadratin.
- **Non-régression** : popup de contact ouverte depuis le lien « Contact » du pied de page à 1440 (`/`), 390 (`/en/projects`), 320 (`/resume`) : `dialog` modal, focus sur Nom, Échap ferme et rend le focus au lien. Menu mobile à 390, 320, 600 : ouvre (`aria-expanded`), panneau sans chevauchement du logo, Échap ferme. Impression du CV (`emulateMedia print`, FR et EN) : en-tête et pied de page masqués par la feuille d'impression, aucun logo cassé ni vide. axe (WCAG 2 A/AA, 2.1, 2.2 AA, bonnes pratiques) à 1440, 390 et 320 sur les 4 pages x 2 langues : 0 violation, console sans erreur ; seul incomplete : `color-contrast` sur `#projects-title` de l'Accueil (déjà connu).
- **404** : `/zzz`, `/projects/zzz`, `/en/blog/zzz` : ni en-tête ni logo (connu, lot 5), aucun logo vide. `/blog/zzz` (404 d'article) : en-tête et pied de page complets, logo 139x22 correct, sprite présent.

## Non vérifié

Rendu du favicon dans un vrai onglet (headless, PNG et ICO lus à la place), Safari et iOS (apple-touch-icon, rendu SVG `<use>`), Firefox, Windows en contraste élevé réel (émulation `forcedColors` de Chrome seulement), lecteur d'écran, partage réel sur LinkedIn / X (cache et recadrage de l'aperçu), impression papier du logo, `prefers-reduced-motion` (le logo n'a pas d'animation).

## Findings

### Bloquant
Aucun.

### À corriger
- **QL-01 Mode contraste élevé clair : le J jaune du pied de page est presque invisible.** Pied de page, `forcedColors: active` avec `colorScheme: light` : le fond passe à Canvas (blanc), le mot suit la couleur de lien, mais le J garde `--logo-j: var(--color-brand)` (jaune `#FFD43B`, 1,43:1 sur blanc) car le remplissage SVG n'est pas forcé (`logo-qa-fc-light-footer.png`). Le nom accessible reste correct, mais la lettre est à peine visible (en contraste élevé sombre, tout est jaune lisible ; en-tête OK dans les deux cas). Piste : `@media (forced-colors: active) { .brand--on-ink { --logo-j: currentColor; } }`. Rôle : `frontend-developer`. **Corrigé le 2026-12-07** : `@media (forced-colors: active) { .brand--on-ink { --logo-j: currentColor; } }` (vérifié : J en LinkText en contraste élevé, jaune sinon).

### Amélioration
- **QL-02 `/admin` n'a ni en-tête ni logo** : la page ne rend que `<main class="legacy admin-root">` (« Loading… »), alors que DESIGN §8 prévoit « en-tête jaune simple ». Le sprite du logo y est monté pour rien. axe y signale `page-has-heading-one` (modéré, hérité, hors logo). Rôle : `frontend-developer` (à planifier avec le lot Admin). **Corrigé le 2026-12-08 (lot 5)** : en-tête jaune simple (logo + H1 « Administration »), le titre « COMMAND CENTER » de l'interface passe en h2 ; le reste de l'admin est inchangé.
- **QL-03 Image OG : capture Relanceo en français sur la carte EN, et illisible en miniature** : `og-home-en.png` montre « Créer un compte gratuit » et « Voir comment ça marche » ; les textes de la capture font 8 à 10 px dans l'image, donc illisibles en aperçu. La même image `og-home-*` est aussi servie pour `/projects`, `/resume` et `/blog` (comportement antérieur). Piste : recadrer la capture sur le titre, ou la remplacer par une version anglaise. Rôle : `visual-asset-curator`. **Corrigé le 2026-12-08 : variante tableau validée par l'utilisateur.**
- **QL-04 Aperçu d'onglet non vu** : le favicon n'a pas pu être capturé dans un onglet Chrome ; à regarder à la main (onglet clair et sombre, favoris) avant mise en ligne. Rôle : orchestrateur.
- **QL-05 Hors logo, vu au passage : la 404 d'article** (`/blog/zzz`) affiche les deux boutons « Retour à l'accueil » et « Back to home » dans la même page FR. Rôle : `frontend-developer` (lot 5). **Corrigé le 2026-12-08 (lot 5)** : la 404 de groupe n'a plus qu'une langue ; la 404 globale reste bilingue (français, puis bloc anglais `lang="en"` avec bouton secondaire).

## Remise en état
Serveur 3139 arrêté ; ports 3000 et 8080 non touchés ; scripts, mesures et JSON Lighthouse dans le répertoire de session. Captures `logo-qa-*` ajoutées à `docs/screenshots/v2/`. Aucun fichier de code modifié, aucun commit.

## Verdict Logo Bloc
Prêt : 0 bloquant, 1 à corriger (QL-01, contraste élevé, correctif d'une ligne), 4 améliorations.

## Lot 5 : revue (code-reviewer, 2026-12-08)
Build OK ; `next start` sur 3187, arrêté (3000 et 8080 intacts). Vérifié par curl : `/zzz`, `/en/zzz`, `/en/blog/zzz`, `/projects/zzz` 404 rendues côté serveur (`<html lang="fr">`, un seul H1, section `lang="en"`, lien d'évitement, pas de JSON-LD Person, popup de contact présente) ; `/admin` 200, `noindex, nofollow`, un H1. Non vérifié : connexion, upload et enregistrement de l'admin (sur localhost la page affiche « Admin indisponible ici », cookie `SameSite=Strict` de l'API), donc lecture du diff seulement.

### Bloquant
Aucun.

### À corriger
- **L5-01 `/blog/zzz` : coquille d'erreur Next, corps serveur vide** (`src/app/(fr)/blog/[id]/page.tsx:50`, `notFound()`). Reproduit : `curl /blog/zzz` renvoie 404, `x-nextjs-prerender: 1`, `Cache-Control: s-maxage=300`, `<html id="__next_error__">` sans `lang`, `<body>` sans contenu visible. La 404 du groupe `(fr)` n'existe que dans la charge RSC : elle apparaît après hydration. Scénario : JavaScript coupé, lecteur d'écran avant hydratation ou robot sans rendu : page blanche (le texte anglais « This page could not be found. » de Next n'est lui aussi que dans la charge). Statut et `noindex` corrects, donc pas de risque SEO. Même comportement qu'avant le lot (le dev l'a vu), non introduit ici. Correctif simple : non trouvé avec certitude ; ma copie de test n'a pas pu être construite (liens symboliques de `node_modules` refusés par Turbopack), donc **aucune piste testée**. À essayer, une par une : retirer `generateStaticParams() { return []; }` (ligne 15), ou `export const dynamic = "force-dynamic"` sur cette route (perd l'ISR des articles, à mesurer). À défaut, accepter et le documenter. Rôle : `frontend-developer` (timeboxé), arbitrage `orchestrateur`. **Accepté le 2026-12-08, comportement de Next, statut 404 et noindex corrects.** Deux pistes essayées (build de production avec une API locale simulée : un article existant, port 3134) : (1) sans `generateStaticParams`, la route passe en ƒ, l'article perd l'ISR (`Cache-Control: private, no-store`) et `/blog/zzz` reste une coquille ; (2) `dynamic = "force-static"` + `dynamicParams = true`, ISR gardé (MISS puis HIT, `s-maxage=300`) mais même coquille. Le code d'origine est remis. Cause : tout `notFound()` levé pendant un rendu à la demande donne la coquille `__next_error__` (la 404 du groupe n'est que dans la charge RSC). `/en/blog/zzz` et `/blog/%ZZ` n'ont pas le problème car aucune route ne les prend : Next sert la 404 globale, prérendue au build (`/blog/%ZZ` y est réécrit par `proxy.ts`).

### Amélioration
- **L5-02 404 globale bilingue : choix acceptable** (`src/app/global-not-found.tsx:21`, `NotFoundPage.tsx:36`). Accessibilité : `lang="en"` sur la section déclare bien le changement de langue (WCAG 3.1.2), un seul H1 (FR) puis un h2 (EN), ordre des titres correct, un seul bouton primaire, cibles focusables au clavier dans l'ordre visuel. SEO : page `noindex`, `<html lang="fr">` sans conséquence d'indexation. Limite d'usage : un visiteur sur `/en/zzz` voit d'abord le français et l'en-tête FR (la page n'a pas le chemin). Piste si cela gêne : le `proxy.ts` réécrit déjà vers `/__introuvable` ; il pourrait réécrire `/en/*` inconnu vers une page sœur anglaise, mais cela rouvre la question de la 404 rendue en JS (L5-01). Ne pas faire dans ce lot. Rôle : `orchestrateur` (décision, DESIGN §8 à jour).
- **L5-03 Deux balises robots par 404 : pas un problème** (`global-not-found.tsx:15`, `(fr)/not-found.tsx:7`). Reproduit : `noindex` (Next) puis `noindex, follow` (la nôtre), sur toutes les 404. Google fusionne les directives et retient la plus restrictive ; les deux contiennent `noindex`, `follow` est la valeur par défaut, donc aucune contradiction. On peut retirer `robots` des metadata sans changement de résultat, mais ce n'est pas utile. Rôle : aucun.
- **L5-04 Admin : aucune régression trouvée à la lecture du diff** (`Admin.js:321,394`, `AdminLoader.js:8`, `admin/page.tsx`). Les changements portent sur une balise `h1` vers `h2` (classe `admin-main-title` conservée, `Admin.css:90` ne cible que la classe), un libellé de champ et le texte de chargement. Aucun gestionnaire, état, appel API ni `value` modifié : la connexion, l'upload (`uploadImage`) et l'enregistrement envoient les mêmes données. Le libellé de couverture est exact (`blogCoverUrl`, `api.ts:149`, n'accepte que `https://`). Hiérarchie des titres : h1 « Administration », h2 (connexion, indisponible, COMMAND CENTER), h3 (Blog Entries) : correcte. En-tête rendu avec Bootstrap déjà chargé (capture lot5-admin-1440) : pas de décalage. Reste à faire en QA sur jack0237.com ou `localhost:3000` : se connecter, téléverser une image, enregistrer un article de test, vérifier que seule l'interface change. Rôle : `qa-tester`.
- **L5-05 Admin : langue mélangée** (`AdminLoader.js:8`). « Chargement… » et « Administration » sont en français, le reste de l'interface (« VERIFYING CREDENTIALS... », « SYSTEM ADMIN TERMINAL ») en anglais. Page privée `noindex`, usage par une seule personne : sans gravité, à unifier à la refonte de l'admin. Rôle : `frontend-developer` (plus tard).
- **L5-06 Fidélité DESIGN** : `--nf-pad-*` ajoutés à `tokens.css` aux deux paliers, aucune valeur en dur dans `.nf` ; bouton secondaire sur jaune lisible (capture EN 390) ; aucun tiret cadratin dans les textes publics du diff (seulement des commentaires). Rien à corriger.

### Remise en état
Serveur 3187 arrêté (port libre vérifié) ; copie de test dans le répertoire temporaire supprimée ; aucun fichier de code modifié, aucun commit ; seule cette section a été ajoutée à `docs/AUDIT.md`.

### Verdict
Prêt pour la QA : 0 bloquant, 1 à corriger (L5-01, ancien, timeboxé), 5 améliorations ou constats.

## Lot 5 : QA (ux-qa-auditor, 2026-12-08)
Build de production, `next start` sur 3191 (arrêté, port libre vérifié ; 3000 et 8080 intacts). Chrome headless (puppeteer-core) + axe-core (wcag2a/aa, 21, 22aa, best-practice). Captures : `docs/screenshots/v2/lot5-qa-*`. L5-01 (coquille de `/blog/zzz`) accepté, non rouvert.

### Résultats
- **Statut et robots** : `/zzz`, `/en/zzz`, `/projects/zzz`, `/en/blog/zzz`, `/blog/zzz` renvoient 404 avec `noindex` puis `noindex, follow` (L5-03). `/admin` : 200, `noindex, nofollow`. Accueil FR et EN : 200, indexables, JSON-LD Person présent ; pas de Person sur les 404.
- **Largeurs 1440 / 768 / 390 / 320** : aucun défilement horizontal, un seul H1, police minimale 14 px, aucune erreur console (hors la 404 du document lui-même). `/blog/zzz` affiche la même 404 après hydratation.
- **Clavier** : ordre lien d'évitement, logo, Projets, CV, Blog, FR, EN, puis les deux boutons de la 404 ; contour 3 px visible partout. Le lien d'évitement mène à `#main` et le focus y arrive. Lien « Contact » du pied de page (404 FR 1440 et 390, 404 EN 390, accueil FR 1440, accueil EN 390) : popup ouverte, focus sur « Nom », focus gardé dans la popup, Échap la ferme et rend le focus au lien « Contact », URL inchangée.
- **axe** : 0 violation sur les 404, `/admin` et les accueils (1440 et 390) ; seul « color-contrast » reste « à vérifier » sur l'accueil (fond jaune), sans lien avec ce lot.
- **Zoom 200 %** (720 et 640 px CSS, DPR 2) : pas de défilement horizontal (`lot5-qa-404-zoom200-1280.png`).
- **forced-colors** : logo, liens et boutons des 404 et de l'accueil prennent les couleurs système, boutons avec bordure de 2 px, rien d'invisible (`lot5-qa-forced-404-1440.png`, `lot5-qa-forced-home-1440.png`).
- **Admin** : en-tête du site + carte « ADMIN INDISPONIBLE ICI », Bootstrap chargé, pas de décalage, 0 violation axe, pas de débordement à 320. **Non vérifié** : connexion, téléversement, enregistrement (hors jack0237.com et `localhost:3000`) ; à faire sur la prod (L5-04).
- **OG** : `og-home-fr.png` et `og-home-en.png` en 1200x630, servis en 200 ; l'accueil FR et EN déclare `og:image` (bon fichier par langue), `og:image:width/height/type/alt`, `twitter:card=summary_large_image` et `twitter:image`. Rendu lisible.
- **Texte** : aucun tiret cadratin ni numéro de téléphone dans les pages testées.

### Bloquant
Aucun.

### À corriger
Aucun.

### Amélioration
- **QF-01 Image OG anglaise : maquette Relanceo en français** (`public/og/og-home-en.png`). La carte montre « TOTAL IMPAYÉ », « en retard », « payée », « Exemple illustratif » sous un titre anglais. Cohérent avec un produit francophone, mais mélange de langues dans l'aperçu de partage EN. Rôle : `design-director` (décision), puis `frontend-developer` (`docs/directions/og/render.mjs`). **Traité le 2026-12-09 (lot 6 B)** : aperçu Relanceo redessiné avec ses textes en anglais (« Total unpaid », « overdue », « paid », « Illustrative example »), validé par l'utilisateur ; `public/og/og-home-en.png` remplacé, `og-home-fr.png` inchangé (même md5). Voir `docs/SEO.md` 6.10.
- **QF-02 `/admin` porte le JSON-LD Person** (hérité du layout racine). Page `noindex` : sans effet SEO. Retirer si simple, sinon ignorer. Rôle : `frontend-developer`.
- **QF-03 `/en/zzz` en français d'abord** : déjà L5-02, accepté. Aucune action.

### Remise en état
Serveur 3191 arrêté ; aucun fichier de code modifié, aucun commit ; seules cette section et les captures `lot5-qa-*` ont été ajoutées.

### Verdict
**PRÊT** : 0 bloquant, 0 à corriger, 3 améliorations (QF-03 déjà accepté). Connexion à l'admin non vérifiée (limite d'environnement).

## SEO : revue (code-reviewer, 2026-12-08)

Diff non commité relu ; `npm run build` (API réelle : 0 article) puis build avec une API simulée (2 articles, port 3196) servi sur 3195 et 3197. Serveurs et simulateur arrêtés, `.next` reconstruit avec l'API par défaut, aucun fichier de code modifié.
Vérifié : blog vide = `noindex, follow` FR et EN, canonical et hreflang réciproques, blog absent du sitemap ; avec articles = indexable, présent au sitemap avec les articles (`lastmod` = `updatedAt` sinon `publishedAt`) ; JSON-LD du `BreadcrumbList` et du `ProfilePage` conformes ; textes 6.3 identiques (espace insécable avant « : » voulue), 0 tiret cadratin et 0 numéro de téléphone dans le diff ; `og:image:alt` et `twitter:image:alt` présents sur les 4 pages et l'article.
Non vérifié : Rich Results Test (hors ligne) ; ISR réel sur 300 s ; build avec API coupée (lu dans le code seulement).

### Bloquant
Aucun (le blog est vide aujourd'hui). Le premier point ci-dessous le devient dès le premier article.

### À corriger
- **[Corrigé le 2026-12-08, voir « Correctifs » ci-dessous]** **SEO-01 : API coupée au build = blog `noindex` et articles hors sitemap.** `src/lib/api.ts:78` (`readList` renvoie `[]` au build) alimente `src/site/metadata.ts:112` (`hasPosts` faux, donc noindex) et `src/app/sitemap.ts:29,55` (blog et articles absents). Scénario : un déploiement tombe pendant une panne de `api.jack0237.com` alors que le blog contient des articles ; `/blog` et `/en/blog` sont servis `noindex` et le sitemap ne liste plus aucun article, jusqu'à la première régénération ISR réussie (300 s après le déploiement, plus la visite qui la déclenche, puis une seconde visite car la page périmée est servie d'abord). Un Googlebot de passage peut désindexer la liste. En production (ISR) la panne garde bien la version en cache, mais celle-ci est la version vide du build. Distinguer « API répond 0 article » de « API en erreur » : `getBlogPosts` doit renvoyer un état d'erreur, `blogMetadata` ne pose `noindex` que sur une liste vide confirmée, et le sitemap/le build doit échouer (ou reprendre le sitemap précédent) sur erreur plutôt que publier une liste vide. Rôle : `backend-developer` / `frontend-developer`.
- **[Corrigé le 2026-12-08]** **SEO-02 : `author` et `publisher` du `BlogPosting` ne sont qu'une référence `@id`.** `src/app/(fr)/blog/[id]/page.tsx:105-106` ; le `Person` complet est dans un autre `<script>` (`src/site/RootDocument.tsx:24`). Google exige `author.name` et ne documente pas la résolution d'un `@id` d'un bloc à l'autre : risque d'avertissement « nom de l'auteur manquant » à la validation du premier article. Mettre `{ "@type": "Person", name, url }` en ligne (garder l'`@id`). À confirmer avec le Rich Results Test sur la préproduction. Rôle : `frontend-developer`.

### Amélioration
- **SEO-03 : trois caches ISR indépendants** (`/blog`, `/en/blog`, sitemap) : au premier article, pendant quelques minutes l'une des deux listes peut rester `noindex` alors que le sitemap la contient avec son hreflang. Transitoire, sans gravité ; `revalidateTag("blogs")` les réaligne. Rôle : `frontend-developer` (documenter seulement).
- **[Corrigé le 2026-12-08 : suit `postLocale`]** **SEO-04 : article en anglais** : `src/app/(fr)/blog/[id]/page.tsx:117-120` met le fil d'Ariane en français (« Accueil > Blog ») pour un article `inLanguage: "en"`, sans alternate. Cohérent avec « URL unique, cadre français », à assumer ou à suivre `postLocale`. Rôle : `frontend-developer`.
- **SEO-05 : `lastmod` des articles = `updatedAt` brut de l'API** (`src/lib/api.ts:141`). Si l'API met `updatedAt` à jour sans changement de contenu (revalidation, n8n), Google finira par ignorer `lastmod`. À vérifier côté API. `CONTENT_UPDATED` (`src/lib/site.ts:26`) reste manuel, sans garde-fou : une retouche de texte oubliée garde l'ancien `lastmod`. Rôle : `backend-developer`.
- **SEO-06 : `Breadcrumbs` est émis aussi sur `/blog` en `noindex`** (`src/site/blog/BlogListPage.tsx:21`) : inoffensif, aucun changement requis.

### Verdict
0 bloquant, 2 à corriger (SEO-01 avant le premier article), 4 améliorations.

### Correctifs (frontend-developer, 2026-12-08)
- **SEO-01** : `readList` renvoie `{ items, ok }` et `getBlogList()` expose `ok` (`src/lib/api.ts`). `/blog` et `/en/blog` ne sont en `noindex` que sur une liste vide **confirmée** par l'API ; API en erreur = page indexable. Le sitemap est rendu **à la demande** (`connection()`, plus jamais au build) : le build Vercel ne dépend plus de l'API pour le sitemap et ne peut pas figer un sitemap amputé. La lecture reste en cache fetch 300 s (tag `blogs`) ; sur erreur sans liste en cache, le sitemap répond 500 (Google garde la version déjà lue et réessaie) au lieu de publier une liste sans articles. Choix préféré à « faire échouer le build » : un déploiement reste possible pendant une panne de l'API.
- **SEO-02** : `author` et `publisher` = `PERSON_REF` en ligne (`@type`, `@id`, `name`, `alternateName`, `url`, sans e-mail), partagé avec le `Person` du layout (`src/site/components/JsonLd.tsx`).
- **SEO-04** : fil d'Ariane de l'article dans sa langue (`Home > Blog </en/blog> > title` pour un article `en`).
- Preuves (`next build` + `next start` port 3192, API simulée port 3193 à état commutable, forme des types de `src/lib/api.ts`) :
  - API vide au build : `/blog`, `/en/blog` en `noindex, follow`, sitemap 200 à 6 URL ;
  - API en erreur (503) au build : `/blog`, `/en/blog` sans balise robots (indexables), sitemap 500 ; API rétablie : sitemap 200 à 10 URL (blog FR/EN + 2 articles) ; nouvelle panne : sitemap toujours 10 URL (servi du cache, aucun appel à l'API) ;
  - 2 articles au build : blog indexable, sitemap 10 URL, `BlogPosting.author` = Person complet, fil d'Ariane FR pour l'article `fr`, EN pour l'article `en`.
  - Non vérifié : comportement au-delà de 300 s (revalidation en échec sur une entrée périmée), cache de données Vercel après un nouveau déploiement.
  - Build final refait avec l'API réelle (0 article) : `noindex` sur le blog, sitemap 200 à 6 URL ; serveurs arrêtés, entrées du simulateur retirées de `.next/cache`.

## SEO : QA (ux-qa-auditor, 2026-12-08)

Build de production (`npm run build`, API réelle : 0 article), `next start` sur 3193 (arrêté ; 3000 et 8080 intacts). Chrome headless (puppeteer-core), axe-core (wcag2a/aa, 21aa, 22aa, best-practice), Lighthouse mobile. Captures : `docs/screenshots/v2/seo-qa-{accueil,projects,blog}-{1440,390}.png`. SEO-01, SEO-02 et SEO-04 non rouverts.

### Vérifié (preuve)
- **8 pages FR/EN** : 200, un seul H1, `lang` correct, `title`, `description`, canonical, hreflang fr/en/x-default réciproques, `og:*` (title, description, url, locale, `locale:alternate`, image 1200x630 PNG par langue), `og:image:alt` et `twitter:image:alt` propres à chaque page (EN : mention « in French » pour la maquette), `twitter:card=summary_large_image`. Titles 46 à 62 car., descriptions 87 à 160 car.
- **Robots** : `/blog` et `/en/blog` = `noindex, follow` (0 article) ; les 6 autres pages sans balise robots (indexables) ; `/admin` = 200, `noindex, nofollow`, sans canonical ni hreflang ; `/zzz` et `/en/zzz` = 404 `noindex` (L5-03/L5-02 connus).
- **JSON-LD analysé** (JSON.parse OK sur toutes les pages) : Person (partout, `@id` `#person`, `sameAs` 3 profils), WebSite + ProfilePage (`mainEntity` = Person, `dateModified` 2026-12-08) sur `/` et `/en`, BreadcrumbList Accueil > page sur Projets, CV, Blog (FR et EN, `item` absolus dans la bonne langue). `jobTitle` suit la langue. Aucun e-mail, `mailto`, `tel` ni numéro dans les blocs JSON-LD.
- **sitemap.xml** : 200, `Content-Type: application/xml`, `cache-control: public, max-age=0, must-revalidate`, 25 ms au premier appel, 3 ms ensuite ; 6 URL (blog absent), alternates réciproques, `lastmod` 2026-12-08 / 2026-12-05, priorités 1 / 0.9 / 0.8 / 0.7 / 0.7 / 0.6 propres. **robots.txt** : 200, `text/plain`, 7 ms, `Allow: /` + `Sitemap: https://jack0237.com/sitemap.xml`.
- **Régression visuelle** : accueil, `/projects`, `/blog` à 1440 et 390 px, aucun défilement horizontal, aucune erreur console, `/blog` vide affiche « Aucun article publié pour le moment ». **axe** : 0 violation sur les 6 vues ; « color-contrast » reste « à vérifier » sur l'accueil (fond jaune), comme au lot 5.
- **Lighthouse mobile, accueil FR (3 passes)** : SEO 100 / 100 / 100, accessibilité 100, bonnes pratiques 100, performance 98 à 99 (LCP 1,1 s, CLS 0, TBT 100 à 150 ms).
- **Texte** : 0 tiret cadratin dans le HTML rendu des 8 pages et dans les lignes ajoutées du diff `src` ; 0 numéro de téléphone.
- **Non vérifié** : Rich Results Test et Search Console (hors ligne) ; sitemap avec articles et API en panne (déjà prouvé en revue, non rejoué) ; production Vercel (en-têtes du CDN).

### Bloquant
Aucun.

### À corriger
Aucun.

### Amélioration
- **QS-01 robots.txt n'est pas rendu à la demande** : `/robots.txt` est prérendu statique (`○` au build) ; seul `/sitemap.xml` est dynamique (`ƒ`). Sans effet (contenu constant), mais la note « robots.txt à la demande » est inexacte. Rôle : `frontend-developer` (doc `docs/SEO.md` 6.7).
- **QS-02 Canonical de l'accueil sans barre finale** : `<link rel="canonical" href="https://jack0237.com">` alors que hreflang et sitemap utilisent `https://jack0237.com/`. Équivalent pour Google, mais harmoniser évite les comparaisons littérales ratées. Rôle : `frontend-developer` (`src/site/metadata.ts`).
- **QS-03 Titles FR de 62 caractères** (`/projects`, `/blog`) : risque de troncature dans les résultats (~60). Optionnel. Rôle : `seo-specialist` (texte), puis `frontend-developer`.
- **QS-04 Image OG identique sur toutes les pages** (P1-6 encore ouvert) et maquette Relanceo en français sur l'image EN (QF-01). Déjà tracés. **Traité le 2026-12-09 (lot 6 B, `docs/SEO.md` 6.10)** : une image par page et par langue, image générée par article, QF-01 corrigé.
- **QS-05 Connus, inchangés** : double balise robots sur les 404 (`noindex` et `noindex, follow`, L5-03), Person sur `/admin` (QF-02). Le pied de page publie `jasonngueguim@gmail.com` en clair (choix de contenu, hors JSON-LD).

### Remise en état
Serveur 3193 arrêté, port libre ; scripts et JSON Lighthouse dans le dossier temporaire de session ; aucun fichier de code modifié, aucun commit ; seules cette section et les captures `seo-qa-*` ont été ajoutées.

### Verdict
**PRÊT** : 0 bloquant, 0 à corriger, 5 améliorations.


## Lot 6 revue (`code-reviewer`, 2026-12-09)

Périmètre : diff non commité du lot 6 (A : titres, IndexNow, `.env.example` ; B : images de partage, `opengraph-image.tsx`, polices). `npx tsc --noEmit` : 0 erreur. `npm run build` : OK (route `/blog/[id]/opengraph-image-1vfgue/[__metadata_id__]`). Vérifié sur un build de production servi sur 4123 avec une API factice sur 4010 (articles sans couverture, avec couverture https PNG, SVG, http, inconnu) ; serveurs arrêtés, 3000 et 8080 intacts, aucun fichier de code modifié.

### Vérifié (preuve)
- **Métadonnées** : `/en/projects`, `/en/blog`, `/resume` servent `og:image` et `twitter:image` = `/og/og-<page>-<langue>.png` avec le bon alt FR ou EN (`og:image:alt` et `twitter:image:alt`). Les alt FR contiennent bien l'espace insécable avant « : ».
- **Article** : `og:image` = `/blog/<id>/opengraph-image-1vfgue/og?<hash>`, 1200 x 630, `twitter:image` identique, alt propre à l'article (variantes sans et avec couverture, FR ou EN selon `lang`). Priorité fichier contre `generateMetadata` conforme : `images` retirés de `generateMetadata`, le fichier gagne. JSON-LD : `image` = couverture, sinon `og-blog-<langue>.png`.
- **Rendu** : couverture https PNG (gabarit à droite) et sans couverture corrects à l'oeil ; cover SVG et http : repli propre sans couverture ; article inconnu : 200 avec l'image générique, `max-age=60`.
- **Traçage Vercel** : le `.nft.json` de la route contient `src/fonts/og/*.ttf` et `public/og/og-blog-fr.png` (Turbopack suit `join(process.cwd(), ...)`). Pas d'`outputFileTracingIncludes` nécessaire. À confirmer sur un vrai déploiement.
- **IndexNow** : clé de 32 octets sans saut de ligne, servie 200 `text/plain` (le proxy ne l'intercepte pas) ; ping seulement si `blogs` et `VERCEL_ENV=production`, dans `after()`, timeout 3 s, corps jamais journalisé, URLs `/blog`, `/en/blog`, `/blog/<id>`.
- **Texte** : 0 tiret cadratin et 0 téléphone dans les lignes ajoutées de `src` ; alt identiques à CONTENT.md §10.1 ; PNG de 55 à 76 Ko ; polices OFL 1.1 avec licence, Mona Sans non modifiée (nom réservé respecté).
- **Non vérifié** : déploiement Vercel réel, ping IndexNow réel, rendu des cartes par X, Facebook ou LinkedIn.

### Bloquant
Aucun.

### À corriger
- **L6R-01 Limite de taille non appliquée en flux** (`src/app/(fr)/blog/[id]/opengraph-image.tsx`, `loadCover`) : sans `content-length` (réponse chunked), tout le corps est lu par `res.arrayBuffer()` avant le contrôle des 5 Mo ; seul le délai de 4 s borne la lecture. Scénario : couverture servie en chunked sur plusieurs centaines de Mo. Correction : lire `res.body` par `getReader()`, cumuler et annuler au-delà de 5 Mo. Rôle : `frontend-developer`. **Corrigé le 2026-12-09** : `readCapped` lit le flux et appelle `reader.cancel()` au-delà de 5 Mo ; preuve sur une API simulée : couverture https de 8 Mo servie sans `content-length`, connexion fermée par le client après 5 439 488 octets, image 200 sans couverture.
- **L6R-02 La couverture est aussi téléchargée pendant le rendu de la page article** : `generateImageMetadata` appelle `loadArticle` donc `loadCover`, seulement pour choisir l'alt « avec la couverture ». Chaque génération de la page attend la couverture (jusqu'à 4 s, par lecture du code, non chronométré) puis la route image la retélécharge. Correction : décider l'alt sur `blogCoverUrl(post.image)` sans téléchargement. Rôle : `frontend-developer`. **Corrigé le 2026-12-09** : `generateImageMetadata` ne lit plus que l'article ; l'alt cite la couverture si l'URL passe les mêmes contrôles statiques que la route (`coverUrlOk` : https, hôte nommé, extension absente ou lisible). Preuve : pages articles chargées, aucun appel au serveur de couvertures. Écart accepté : couverture qui échoue ensuite, alt « avec la couverture » sur une image sans.

### Amélioration
- **L6R-03 SSRF : aucune restriction de redirection** (`loadCover`) : seule l'URL finale est contrôlée (https) ; un saut intermédiaire vers un hôte https interne est suivi. Risque faible (URL saisie par l'admin authentifié, fonction Vercel sans réseau privé). Durcir si voulu : `redirect: "manual"`, refus des hôtes numériques et `localhost`. Rôle : `frontend-developer`. **Corrigé le 2026-12-09** : `redirect: "manual"`, 3 sauts au plus, chaque `Location` revérifiée par `coverUrlOk` (https, ni `localhost` ni IP littérale) ; preuves : redirection vers http et vers `https://localhost` donnent le repli sans second appel, redirection https suivie (couverture affichée), URL `https://127.0.0.1` jamais appelée.
- **L6R-04 Le build appelle `generateImageMetadata` sans `id`** : journal de l'API factice, `GET /v1/blogs/undefined` pendant `next build`. Sans effet, mais requête inutile ; ajouter `if (!id)` en tête. Rôle : `frontend-developer`. **Corrigé le 2026-12-09** : `(await params)?.id`, aucun appel sans id ; journal de l'API simulée pendant `next build` : seulement `GET /v1/blogs?limit=500`.
- **L6R-05 URL d'image stable, contenu qui change** : le `?<hash>` est celui du build ; après mise à jour de l'article l'image se régénère (tag `blog-<id>`) mais X, LinkedIn et Facebook gardent leur copie. La couverture n'est pas taguée : un fichier changé à URL identique attend 300 s. À noter dans SEO.md. Rôle : `seo-specialist`. **Noté le 2026-12-09** dans `docs/SEO.md` 6.10 (Post Inspector, débogueur Facebook, X).
- **L6R-06 Couverture de 2 à 5 Mo** : le cache de données de Next refuse plus de 2 Mo (erreur journalisée) alors que la limite est 5 Mo ; abaisser à 2 Mo ou `cache: "no-store"`. Rôle : `frontend-developer`. **Corrigé le 2026-12-09 : `no-store`**, parce que le cache de données de Next lit tout le corps (`arrayBuffer`, `patch-fetch.js`) avant de rendre la réponse et annulerait la limite en flux de L6R-01. Conséquence : une route ISR refuse une lecture `no-store` (« Dynamic server usage », vu au test), la route d'image passe donc en `force-dynamic`, mise en cache par le CDN (`s-maxage=300`, inchangé).
- **L6R-07 Logo dupliqué** : `Logo()` écrit `4603` et `729` en dur au lieu de dériver de `LOGO_VIEWBOX`. Rôle : `frontend-developer`. **Corrigé le 2026-12-09** : largeur et hauteur lues dans `LOGO_VIEWBOX`.

### Remise en état
Serveur 4123 et API factice 4010 arrêtés ; scripts et PNG de test dans le dossier temporaire de session ; seule cette section de `docs/AUDIT.md` ajoutée.

### Verdict
**PRÊT AVEC RÉSERVES** : 0 bloquant, 2 à corriger (L6R-01, L6R-02), 5 améliorations.

**Suivi du 2026-12-09 (`frontend-developer`)** : L6R-01 à L6R-07 traités (statut sur chaque ligne). `npx tsc --noEmit` 0 erreur, `npm run build` OK ; tests sur un build servi sur 3291 avec API simulée sur 3292 et serveur https de couvertures sur 3293 (certificat autosigné, `NODE_TLS_REJECT_UNAUTHORIZED=0` pour ce seul test) ; serveurs arrêtés, build propre refait sur l'API réelle, 3000 et 8080 intacts.


## Lot 6 revue ciblée (`code-reviewer`, 2026-12-09)

Lecture seule (aucun build ni serveur, un auditeur QA construit en parallèle) : relecture de `opengraph-image.tsx`, `Logo.tsx`, du chargeur de routes de métadonnées de `node_modules/next` (`next-metadata-route-loader.js`) et de `send-payload.js` / `base-server.js`. Non exécuté : le comportement de `force-dynamic` avec ces en-têtes n'est lu que dans le code de Next.

- **L6R-01 clos** : `readCapped` lit `res.body.getReader()` par morceaux, cumule, appelle `reader.cancel()` et renvoie null dès que le total dépasse 5 Mo ; `content-length` supérieur est refusé avant lecture (corps annulé) ; le délai de 4 s est un seul `AbortSignal` partagé par tous les sauts et la lecture ; une erreur en cours de flux tombe dans le `catch` (gabarit sans couverture).
- **L6R-02 clos** : `generateImageMetadata` décide l'alt avec `coverUrlOf(post)` (contrôle d'URL sans réseau) ; plus de téléchargement dans la page. Écart assumé et documenté : alt « avec couverture » si le téléchargement échoue ensuite.
- **L6R-03 clos, deux limites** : `redirect: "manual"`, 3 sauts au plus, chaque `Location` résolue puis repassée par `coverUrlOk` (https, sans identifiants, hôte refusé). `new URL` normalise `0x7f.1`, `2130706433`, `127.1` en `127.0.0.1` (rejeté par `/^[\d.]+$/`), les IPv6 gardent leurs crochets (rejetés), `localhost` et `*.localhost` rejetés. Limites en Amélioration ci-dessous.
- **L6R-04 clos** : `(await params)?.id` puis `id ? loadPost(id) : null` ; le build ne contacte plus l'API sans id. Le chargeur Next appelle `generateImageMetadata` aussi dans `GET` et `generateStaticParams` : même garde, valable.
- **L6R-05 clos** (note SEO.md 6.10). **L6R-06 clos** : couverture en `cache: "no-store"` (la limite de 5 Mo n'est plus contournée par la lecture complète du cache de données). **L6R-07 clos** : largeur et hauteur du logo dérivées de `LOGO_VIEWBOX` (4603 et 729 retrouvés) ; `Logo.tsx` n'exporte que des constantes, aucun autre changement.
- **`force-dynamic` + en-têtes explicites : cohérent.** Le chargeur de routes d'image Next n'ajoute aucun en-tête aux routes d'image dynamiques (`GET` renvoie telle quelle la `Response` du handler) ; `send-payload.js` ne pose `Cache-Control` que s'il est absent ; les `no-store` par défaut de `base-server.js` ne concernent que les erreurs et le 404 de sous-ressources. Les en-têtes `public, s-maxage=300, stale-while-revalidate=86400` devraient donc sortir tels quels (à confirmer par un `curl -I` en QA, je n'ai pas lancé de serveur).
- **Régression pages** : `page.tsx` inchangé depuis la première revue (JSON-LD sur `blogCoverUrl` brut, volontaire) ; métadonnées des pages statiques non touchées.

### Bloquant
Aucun.
### À corriger
Aucun.
### Amélioration
- **L6R-08 Garde d'hôte incomplète** (`coverUrlOk`) : `localhost.` (point final) n'est pas rejeté, et un nom public qui résout vers une IP privée (`x.nip.io`, rebinding DNS) passe ; non couvrable sans résolution DNS. Risque faible (URL de l'admin authentifié, Vercel sans réseau privé). Ajouter `host.replace(/\.$/, "")` avant les tests. Rôle : `frontend-developer`. **Corrigé le 2026-12-09** : point final retiré du nom d'hôte avant les contrôles (`localhost.` refusé) ; le rebinding DNS reste non couvert, comme indiqué.
- **L6R-09 La revalidation à la demande ne rafraîchit plus l'image** : route sans ISR, donc `revalidateTag("blog-<id>")` ne purge que la lecture de l'article ; le CDN garde l'image `s-maxage` 300 s puis la sert périmée une fois pendant la régénération (`stale-while-revalidate`). Acceptable ; réduire `stale-while-revalidate` (par exemple 600) si la fraîcheur compte. Hors Vercel (`next start`), `force-dynamic` re-rend et re-télécharge la couverture à chaque requête. Rôle : `frontend-developer` (décision).

### Verdict
**PRÊT** : les 7 constats L6R-01 à L6R-07 sont clos, 0 bloquant, 0 à corriger, 2 améliorations.


## Lot 6 QA (`ux-qa-auditor`, 2026-12-09)

Périmètre : diff non commité du lot 6. Build de production (`npm run build`) puis `next start` sur **4420**, API simulée sur 4411 (forme de `src/lib/api.ts`, via `NEXT_PUBLIC_API_URL`) et serveur https de couvertures sur 4412 (certificat autosigné, hôte `cover.example.test` résolu en local par un préchargement DNS, `NODE_TLS_REJECT_UNAUTHORIZED=0` pour ce seul test). Navigateur : Chrome headless (puppeteer-core). Captures : `docs/screenshots/v2/lot6-qa-*`.

### Vérifié sur le build servi (preuve)
- **8 pages, balises** : `title` 54 / 56 / **60** / 59 / 47 / 46 / 59 / 53 caractères (FR modifiés Projets 60 et Blog 59, ≤ 60 ; espace insécable comptée pour 1). `og:title`, `og:description`, `twitter:title` suivent. `og:image` et `twitter:image` en URL absolue `https://jack0237.com/og/og-<page>-<langue>.png`, 1200 x 630, `og:image:type` png, `twitter:card` summary_large_image, `og:locale` fr_FR / en_US (+ alternate). `og:image:alt` et `twitter:image:alt` identiques à CONTENT.md §10.1 pour les 8 pages.
- **8 PNG** : 200, `image/png`, 1200 x 630 RVB, 57 à 76 Ko (63, 58, 74, 73, 72, 76, 57, 58), octets identiques à `public/og/`. Ouverts à l'oeil (planches `lot6-qa-og-pages-a/b.png`) : bonne page et bonne langue, EN entièrement en anglais (badges de statut compris), CV sans « EDGD Conseil ».
- **Article (API simulée)** : FR sans couverture, EN avec couverture https, titre de 230 caractères avec et sans couverture, couverture injoignable, id inconnu. `og:image` = `/blog/<id>/opengraph-image-1vfgue/og?<hash>`, `twitter:image` identique, alt dans la langue de l'article (« with the article cover » / « avec la couverture de l'article », titre coupé en « … » dans l'alt seulement), JSON-LD `image` = couverture sinon `og-blog-<langue>.png`. Image 200 `image/png`, 1200 x 630, `cache-control: public, max-age=300, s-maxage=300, stale-while-revalidate=86400`. Id inconnu : page 404, image 200 identique octet pour octet à `og-blog-fr.png`, `max-age=60`. Rendu vérifié à l'oeil (`lot6-qa-og-articles.png`) : titre coupé proprement avec « … » (3 lignes sans couverture, 5 avec), couverture cadrée sur la plaque pâle, repli sans couverture correct.
- **IndexNow** : `/b93a7a27a55724d8bd05496cf48025e1.txt` 200, `text/plain; charset=UTF-8`, 32 octets, contenu exact. `/api/revalidate` : 401 sans secret et avec un faux secret ; 200 avec le secret factice. Un préchargement qui journalise tout `fetch` sortant : aucun appel sans `VERCEL_ENV` ni avec `preview` ; avec `production`, un seul POST vers `api.indexnow.org`, **intercepté par le préchargement (rien d'envoyé réellement)**, corps attendu (`host`, clé, `keyLocation`, 3 URL), réponse 200 en 49 ms.
- **Non-régression** : 8 pages x 2 largeurs (1440, 390) : 200, un seul h1, aucun débordement horizontal, console sans erreur ni avertissement. `robots.txt` identique à celui du 2026-12-08. Sitemap : seuls changements, `lastmod` de Projets FR et EN passé au 2026-12-09 ; les entrées Blog et articles n'apparaissent que parce que l'API simulée contient des articles (la base du 2026-12-08 était vide), `lastmod` Blog = 2026-12-09. Zéro tiret cadratin et zéro numéro de téléphone dans le HTML des 8 pages et de 2 articles.
- **Aperçu de partage** (image réduite à 600 x 315 + titre + description, `lot6-qa-share-projects-fr.png`, `lot6-qa-share-article-en.png`) : lisible, titre et logo nets, statuts du tableau de Projets lisibles.
- **Non vérifié** : déploiement Vercel réel (traçage des polices, cache CDN), ping IndexNow réel, cartes réelles de LinkedIn, X, Facebook, Lighthouse et axe (hors périmètre de ce lot), image d'un article de production.

### Bloquant
Aucun.

### À corriger
Aucun.

### Amélioration
- **L6Q-01 Pastille « Internal testing on Google Play » trop large** (`public/og/og-projects-en.png`, source `docs/directions/og/og-home.html`) : elle dépasse la marge droite du tableau (environ 9 px du bord contre 24 px pour les autres lignes) et mord sur le filet de séparation (`lot6-qa-og-projects-en-badge.png`). Cosmétique, lisible. Piste : raccourcir (« Internal test, Google Play ») ou réduire le corps de la colonne de gauche. Rôle : `visual-asset-curator` (+ `design-director`). **Corrigé le 2026-12-09** : texte inchangé ; dans `og-home.html`, noms de projet en 26 px et pastilles des projets en 18 px (les 5, FR et EN), les 5 pastilles alignées sur la même marge droite ; `og-projects-{fr,en}.png` et `planche.png` régénérés, contrôlés à l'oeil, les 6 autres PNG de `public/og/` identiques (md5).
- **L6Q-02 Alt « avec la couverture » alors que la couverture est ignorée** : article dont l'URL passe les contrôles statiques mais injoignable (cas `fr_dead`) : l'image sort sans couverture et l'alt la cite, `JSON-LD.image` pointe l'URL morte. Écart déjà accepté (L6R-02) ; à noter pour le premier article réel. Rôle : `frontend-developer` (priorité basse).
- **L6Q-03 Cache des PNG statiques** : `/og/*.png` répond `Cache-Control: public, max-age=0` sous `next start` (comportement de Next) ; sur Vercel le CDN gère, à confirmer en production. Rôle : `seo-specialist`.
- **L6Q-04 `<html lang="fr">` sur un article EN** : l'attribut reste `fr`, le contenu a `lang="en"`. Héritage du choix d'URL unique `/blog/<id>` (SEO.md 2.6), sans lien avec ce lot ; rappel de AUDIT Q4-04. Rôle : `orchestrateur` (décision).

### Remise en état
Serveurs 4420, 4411 et 4412 arrêtés (3000 et 8080 intacts, vérifiés avec `ss`) ; dossier temporaire de session supprimé ; build propre refait sur l'API réelle ; aucun fichier de code modifié, aucun commit. Seuls ajouts : cette section et six captures `lot6-qa-*`.

### Verdict
**PRÊT** : 0 bloquant, 0 à corriger, 4 améliorations (aucune ne retarde la mise en production). À contrôler après déploiement : traçage des polices sur Vercel, premier article réel dans le Post Inspector de LinkedIn et le validateur de X, ligne `[indexnow]` dans les journaux Vercel.
