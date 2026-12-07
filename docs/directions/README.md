# Refonte 2 : directions visuelles (proposition du 2026-12-05)

Rédigé par `design-director`, phase 1 (constat, références, directions). **Rien n'est choisi** : l'utilisateur tranche, puis `docs/DESIGN.md` sera réécrit. Demande d'origine : `docs/BRIEF.md`, section « Refonte 2 ».

| Fichier | Contenu |
|---|---|
| `a-produit.html` | A, « Produit clair » |
| `b-graphite.html` | B, « Graphite » |
| `c-index.html` | C, « Index » |
| `*-1440.png`, `*-390.png` | rendu page entière, bureau 1440 px et mobile 390 px |
| `assets/relanceo-accueil-1440.jpg` | vraie capture de https://relanceo.cloud/ (1440 × 900, prise le 2026-12-05) |

Chaque maquette est autonome : Mona Sans lue dans `src/fonts/`, aucune requête réseau (vérifié au rendu : 0 requête hors `file://`), aucun U+2014 dans les trois fichiers, pas de débordement horizontal à 1440 ni à 390 px. Contenu : navigation, hero et carte Relanceo, avec les vrais textes de `src/i18n/dictionaries.ts`, sauf deux retouches à faire valider par `content-writer` (voir questions).

## 1. Constat : pourquoi l'Accueil actuel fait « généré par IA »

Relevé sur `docs/screenshots/home-*` et `docs/screenshots/qa/legacy-*` (captures du jour).

1. **Trois familles de police pour trois « voix »** : Mona Sans condensée en capitales (« NGUEGUIM » sur ~270 px de haut, « SERVICES »), Newsreader italique entre guillemets, JetBrains Mono en capitales espacées (« ÉTAPE 01 », « 01 / 06 », « LE PROBLÈME », « RELANCEO.CLOUD »). C'est la combinaison exacte des pages générées en 2025-2026.
2. **Décor sans fonction** : 4 lignes verticales de grille, croix « + » aux coins de chaque scène, fil cyan avec point, connecteurs en arbre au-dessus des services, compteur d'étapes dans l'en-tête.
3. **Néon** : cyan `#00F0FF` en aplat sur `#07090B`, plus un onglet vertical orange collé au bord droit sur toutes les pages.
4. **Aucune preuve visible** : la carte Relanceo montre une citation en italique dans un faux cadre de navigateur, pas une capture. Le seul produit en ligne n'apparaît jamais.
5. **Gabarit répété** : trois cartes de services identiques numérotées 01 / 02 / 03, titres en capitales condensées.
6. **Deux systèmes visuels** : les pages héritées (Projets, CV, Blog) gardent le template d'origine (pastilles à halo, halo violet, titre « THE SHOWCASE » et la phrase « Curated deployments taking physical form in the digital plane » sur la version française, grille vide). Le visiteur change de site en changeant de page.

## 2. Ce qui rend Kibleo, PGS et Relanceo professionnels (mesuré)

| | Kibleo (`docs/MARQUE.md`, `apps/web/src/public/site.css`) | PGS (`docs/BRIEF.md`, `MAQUETTE-ACCUEIL.md`, `globals.css`) | Relanceo (`docs/BRAND.md`, `apps/landing/styles.css`, relanceo.cloud) |
|---|---|---|---|
| Charte écrite avant | oui, 84 lignes, usages interdits | maquette Figma relevée au pixel (boutons 54 px, colonne 1164 px) | oui, « ce que la marque n'est PAS » cite « produit IA avec dégradés et robots » |
| Couleurs | encre + framboise, neutres ardoise | nuit `#0B0C2A` + rouge `#E43637` (3 variantes justifiées par contraste) | ivoire, teal, ambre « jamais dominant », 4 couleurs de statut réservées au produit |
| Part de l'accent | framboise mesurée 0,4 à 1,6 % de la page bureau, plafond écrit 10 % | rouge sur boutons et onglet actif seulement | teal sur boutons et bande de chiffres |
| Polices | Inter seule, 400 et 600 | Montserrat seule | 2 familles, « jamais une troisième » |
| Échelle | 56 / 44 / 30 / 24 / 20 / 17 / 15 px, corps 17/1,6 | titres gras, boutons 12 px gras | H1 46 px maximum, corps ~15 px |
| Rayons, ombres | boutons 12 px, 1 seule ombre (menu) | boutons 2 px | 6 à 12 px, ombre sur l'aperçu seulement |
| Mouvement | 1 animation au chargement, une fois, coupée sous `prefers-reduced-motion` | carrousel, anneau du bouton vidéo | transitions de survol 150 ms, rien au défilement |
| Preuve | vraies captures de l'app, mention « données de démonstration fictives » | illustrations originales du studio, pleine largeur | aperçu du tableau de bord dès le hero, marqué « Exemple illustratif » ; chiffres avec source citée |

Point commun : une à deux polices, un accent qui signale une action, des titres de taille raisonnable (46 à 56 px), et l'image la plus forte de la page est le produit lui-même. PGS est expressif parce que son sujet est l'image (des jeux) ; un portfolio de développeur n'a pas d'illustration à montrer, donc ce qui se transpose de PGS est la méthode (mesures relevées, contraste par jeton), pas le style.

## 3. Recherche externe (portfolios de développeurs, premier écran à 1440 px)

| Site | Ce que j'en tire |
|---|---|
| emilkowal.ski | Nom et rôle en 14 px, puis une phrase « Today » et une liste nom + une ligne par projet. La hiérarchie tient par l'espacement seul (base de C). |
| paco.me | Trois listes courtes (Building, Projects, Writing), liens soulignés, un seul mot en italique. Densité de CV (C). |
| leerob.com | Liste d'articles avec date alignée à droite et filet entre les lignes : modèle pour la page Blog, quelle que soit la direction. |
| antfu.me | Contre-exemple : le texte apparaît en fondu au chargement, la capture headless montre un premier écran presque vide. Aucune animation d'entrée sur le texte. |
| brittanychiang.com | Contre-exemple : colonne gauche fixe et pastilles teal sur bleu nuit, copié par des milliers de portfolios. Un gabarit reconnu se lit comme un template, même bien fait. |

Aucun de ces sites ne montre de capture produit ; l'utilisateur vend un SaaS et des missions, donc la preuve par capture (Kibleo, Relanceo) compte plus pour lui.

## 4. Règles communes aux trois directions

- **Une famille** : Mona Sans (déjà auto-hébergée), 400 et 600, largeur normale. Newsreader et JetBrains Mono disparaissent (la mono ne sert plus qu'au code dans le blog).
- **Titres raisonnables** : H1 de 30 à 56 px selon la direction, aucun mot pleine largeur, aucune capitale forcée.
- **Un accent**, réservé à l'action principale, aux liens et au focus. Mesuré sur les rendus (pixels à ± 24 de la teinte) : 0,1 à 0,8 % de la page bureau, 5 % au plus sur le premier écran mobile (bouton pleine largeur).
- **La preuve** : vraie capture, légendée avec sa source et sa date. Sur mobile, elle est recadrée sur le titre de Relanceo pour rester lisible.
- **Aucune animation** dans les maquettes. Seuls survol et focus. Conséquence : GSAP, Lenis, le relief 3D et l'interrupteur « Réduire les animations » deviennent inutiles.
- Cibles de 44 à 48 px, focus visible, lien d'évitement, menu mobile en `<details>` (A, B) ou liens visibles (C).

## 5. Les trois directions

### A « Produit clair »
**Principe** : le portfolio se présente comme la page d'un produit sérieux, et le premier écran laisse déjà voir la preuve.
- **Palette** : fond `#FAFAF8`, cartes `#FFFFFF`, encre `#16191D` (16,9:1), texte secondaire `#4A535E` (7,5:1), filets `#E3E1DB`, bordure de bouton `#6B7480` (4,5:1), **accent cobalt `#2846C4`** (7,3:1 en texte, blanc dessus 7,6:1). Cobalt choisi pour ne ressembler ni au teal de Relanceo ni au framboise de Kibleo.
- **Typo** : 56 / 32 / 24 / 19 / 17 / 15 / 14 px, corps 17/1,6.
- **Hero** : disponibilité, nom en H1, titre, une phrase, 2 boutons, profils en liens. Hero court : la carte Relanceo commence dans le premier écran (y ≈ 670 px sur 900).
- **Carte** : grille 5/7, texte à gauche, capture à droite dans un cadre à 10 px de rayon et une ombre légère ; sur mobile, capture en premier.
- **Risques** : rupture totale avec le sombre choisi en septembre ; proche des pages SaaS (c'est voulu, mais moins « personnel »).

### B « Graphite »
**Principe** : on garde le sombre de l'identité actuelle, sans néon ni décor : la zone la plus claire de la page est toujours la capture d'un vrai produit.
- **Palette** : fond `#0F1216` (graphite, pas noir), cartes `#161A20`, texte `#E8ECF0` (15,8:1), secondaire `#A1AAB5` (8,0:1), filets `#262C34`, bordure de bouton `#6E7883` (4,2:1), **accent cyan désaturé `#6FC8D4`** (9,7:1 ; texte `#0F1216` dessus 9,7:1).
- **Typo** : 52 / 30 / 28 / 22 / 19 / 17 / 15 px.
- **Hero** : texte à gauche, fiche de faits à droite (disponibilité, ce que je livre, en production, profils, e-mail) : on lit puis on agit.
- **Carte** : capture pleine largeur en haut, texte en trois colonnes dessous (présentation et lien, problème, fonctions et stack).
- **Risques** : le sombre + cyan reste le registre « dev » le plus fréquent ; il faut tenir la discipline (pas de halo, pas de dégradé) sinon on retombe dans le constat.

### C « Index »
**Principe** : une colonne de lecture, comme un CV bien composé : le texte et la liste des projets font le travail, aucun bloc ne cherche à impressionner.
- **Palette** : papier `#F5F2EC`, encre `#1C1B18` (15,4:1), secondaire `#5A564E` (6,5:1), filets `#DAD5CB`, **accent rouille `#A1401C` pour les liens seulement** (5,8:1). Aucun bouton plein.
- **Typo** : 30 / 22 / 19 / 17 / 15 px, colonne de 720 px.
- **Hero** : nom et titre à 30 px, deux phrases, une ligne de liens. Navigation visible en clair, sans menu caché, même sur mobile.
- **Carte** : Relanceo est la première ligne de la liste des projets, ouverte (capture + tableau de définitions) ; les automatisations suivent en lignes d'une phrase.
- **Risques** : peut sembler trop modeste pour un client freelance qui cherche une agence ; demande des textes impeccables ; les résumés d'une ligne des automatisations sont des condensés à valider.

## 6. Ce que chaque direction garde ou jette de l'existant

| | A | B | C |
|---|---|---|---|
| Fond sombre | jeté | **gardé** (graphite) | jeté |
| Cyan | jeté (cobalt) | **gardé**, désaturé, action seulement | jeté (rouille) |
| Mona Sans | gardée, largeur normale | idem | idem |
| Mot géant, italique serif, mono, compteurs, grille décorative, onglet vertical, relief 3D, scènes épinglées | jetés | jetés | jetés |
| Contenu Relanceo (problème, fonctions, stack) | gardé | gardé | gardé, en tableau |
| Structure de l'Accueil du BRIEF | gardée | gardée | resserrée (projets en liste) |

## 7. Recommandation

**A « Produit clair »**, avec la rigueur de **C** pour les pages surtout textuelles (CV, article de blog). Raisons : deux des trois références citées par l'utilisateur sont claires avec un accent rare, et c'est leur registre qu'il juge professionnel ; A rompt le plus nettement avec ce qui fait « IA » (sombre + néon) ; la preuve est visible sans défiler ; c'est la plus simple à décliner sur les pages héritées. **B** est la bonne option si l'utilisateur tient au sombre : elle corrige tous les marqueurs du constat sans changer d'identité. L'utilisateur choisit.

## 8. Questions ouvertes

1. Clair (A, C) ou sombre (B) ? C'est le choix principal.
2. Capture de Relanceo : la maquette montre la page publique. Une capture du tableau de bord réel (app.relanceo.cloud) avec un compte de démonstration serait une preuve plus forte. Possible ?
3. Accent : cobalt, cyan désaturé ou rouille ; ou garder le cyan historique coûte que coûte ?
4. Textes à valider par `content-writer` : « Ce que je livre tourne en production » (slogan relevé par le BRIEF) remplacé par « Mon dernier produit, Relanceo, est en ligne. » ; condensés d'une ligne des automatisations dans C.
5. Marque dans l'en-tête : « Jack0237 » (A, C) ou « Wilfried NGUEGUIM · Jack0237 » (B) ?
6. Automatisations : remplacer les schémas dessinés par de vraies captures des workflows n8n (noms de clients masqués) ?
