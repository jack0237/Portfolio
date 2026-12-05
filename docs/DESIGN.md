# DESIGN.md : direction « Produit clair » (refonte 2)

Source de vérité visuelle de l'équipe. Réécrit par `design-director` le 2026-12-05 après le choix de l'utilisateur (`docs/BRIEF.md`, section « Refonte 2 », décisions du 2026-12-05). La direction de septembre (« Expédition cinématique ») est abandonnée ; son document reste dans l'historique git (commit `3c2f41e` et antérieurs) et ne fait plus foi.

Pièces liées :
- maquette de référence : `docs/directions/a-produit.html` (rendus `a-produit-1440.png`, `a-produit-390.png`) ;
- comparatif et mesures des références Kibleo, PGS, Relanceo : `docs/directions/README.md` ;
- textes : `docs/CONTENT.md` (`content-writer`), assets : `docs/ASSETS.md` (`visual-asset-curator`).

Conventions :
- `[texte]` = emplacement à rédiger ou valider par `content-writer`. Les libellés écrits ici reprennent `src/i18n/dictionaries.ts` ou sont des propositions.
- Aucun tiret cadratin (U+2014) dans ce fichier ni dans les textes publics. Aucun chiffre, client ou témoignage inventé.
- Les composants n'utilisent que les tokens de la section 2, jamais une valeur brute.

---

## 1. Charte

### 1.1 Positionnement

Le portfolio se présente comme **la page d'un produit sérieux** : en dix secondes, un recruteur, un client freelance ou un pair technique sait qui est Wilfried NGUEGUIM, ce qu'il construit, voit la preuve (Relanceo en ligne, en capture réelle) et sait comment le joindre. Le site ne cherche pas à impressionner : il se lit, il se compare, il permet d'agir.

Principe de chaque élément : il sert à **lire, comparer, agir ou prouver**. Sinon il part.

### 1.2 Adjectifs et anti-adjectifs

| Ce qu'on vise | Ce qu'on refuse |
|---|---|
| clair (une idée par bloc, hiérarchie par la taille et l'espace) | spectaculaire, « cinématique » |
| factuel (ce qui existe, ce qui tourne, avec sa source) | sentencieux, slogans à effet |
| précis (mesures, contrastes et tailles écrits ici) | approximatif, « à l'œil » |
| sobre (une famille, un accent rare) | décoratif, néon, effets sans fonction |
| fiable (rapide, accessible, sans JS inutile) | gadget, template reconnaissable |

### 1.3 Ce que le site n'est pas

Repris des marqueurs « IA » relevés dans le BRIEF et des garde-fous du rôle. Aucun ne revient sans raison écrite dans ce document.

- Pas de **mot géant** pleine largeur, pas de titres en **capitales condensées** (« SERVICES »), aucune capitale forcée par CSS.
- Pas de **citation en italique serif** entre guillemets comme « voix personnelle ». Une seule famille de police.
- Pas de **micro-étiquettes monospace** en capitales (« ÉTAPE 01 », « 01 / 06 », « Fig. 02 »), pas de cartes numérotées 01 / 02 / 03.
- Pas de **décor de grille** : lignes verticales, croix « + » aux coins, connecteurs à points, fil qui traverse la page.
- Pas de **néon** (cyan sur noir), de dégradé, de halo, de glassmorphism, de fond 3D, de particules, de paysage « cinématique ».
- Pas de **scène épinglée** ni d'animation au défilement, pas de défilement doux détourné.
- Pas d'**onglet flottant** vertical coloré, pas de pastille de statut lumineuse.
- Pas de **slogans courts et sentencieux** (« Ce que je livre tourne en production », « Dites-moi ce qui vous ralentit, on part de là »).
- Pas de **grille de trois cartes identiques** : les listes courtes sont des lignes séparées par des filets.
- Pas de **faux cadre de navigateur** ni de mockup d'ordinateur : la capture est montrée telle quelle, légendée.
- Pas de barres ou de points de niveau de compétence.
- Pas de thème sombre en parallèle : un seul thème, clair (`color-scheme: light`).

### 1.4 Ce qui fait la qualité (rappel des références, mesuré dans `docs/directions/README.md`)

Une à deux polices, un accent qui signale une action (moins de 2 % de la page), des titres de 46 à 56 px au plus, une seule ombre réservée à l'aperçu produit, des transitions de survol courtes et rien au défilement, et l'image la plus forte de la page est le produit lui-même.

---

## 2. Tokens

Fichier cible : `src/app/tokens.css`, réécrit en entier. Nommage conservé (`--color-*`, `--space-*`, `--radius-*`, `--shadow-*`, `--text-*`).

### 2.1 Couleurs

Des neutres chauds, un accent cobalt, une couleur d'erreur réservée à l'admin. Rien d'autre.

| Token | Valeur | Rôle | Contraste (WCAG 2.x) |
|---|---|---|---|
| `--color-bg` | `#FAFAF8` | fond de page | |
| `--color-surface` | `#FFFFFF` | cartes, en-tête, panneau du menu | |
| `--color-subtle` | `#F1F0EC` | survol des boutons secondaires et des lignes du menu, fond des blocs de code, fond d'attente des captures | |
| `--color-text` | `#16191D` | texte principal, titres, marque « Jack0237 » | 16,87:1 sur bg, 17,63:1 sur surface, 15,46:1 sur subtle |
| `--color-text-2` | `#4A535E` | texte secondaire, métadonnées, légendes, navigation au repos | 7,47:1 sur bg, 7,81:1 sur surface, 6,85:1 sur subtle |
| `--color-line` | `#E3E1DB` | filets de séparation, bordure des cartes et des captures (décoratif, jamais seul porteur d'information) | 1,25:1 sur bg |
| `--color-line-strong` | `#6B7480` | bordure des boutons secondaires et du bouton Menu (composant interactif, seuil 3:1) | 4,53:1 sur bg, 4,74:1 sur surface, 4,15:1 sur subtle |
| `--color-accent` | `#2846C4` | cobalt : bouton principal, liens, focus | 7,27:1 sur bg, 7,60:1 sur surface, 6,66:1 sur subtle |
| `--color-accent-hover` | `#1E369B` | survol du bouton principal et des liens | 9,77:1 sur bg |
| `--color-on-accent` | `#FFFFFF` | texte sur cobalt | 7,60:1 sur accent, 10,21:1 sur accent-hover |
| `--color-danger` | `#B42318` | messages d'erreur de l'admin uniquement | 6,29:1 sur bg, 6,57:1 sur surface |

Calcul : luminance relative WCAG 2.x, refait le 2026-12-05. Tous les textes passent AA, la plupart AAA.

**Règle des liens** : le cobalt et l'encre n'ont que 2,32:1 entre eux. Un lien dans un texte courant est donc **toujours souligné** (WCAG 1.4.1, la couleur seule ne suffit pas). Soulignement 1 px, `text-underline-offset: 3px`, 2 px au survol. Les liens de navigation (en-tête, pied de page) peuvent être non soulignés au repos, identifiables par leur position ; ils se soulignent au survol et au focus.

**Règle de l'accent cobalt** :
- autorisé : bouton principal, liens textuels, liens « Tous les projets » / « Tout le blog », anneau de focus ;
- interdit : fonds de section, titres, icônes décoratives, bordures de carte, pastilles de statut, surlignage ;
- **au plus un bouton principal par écran** (hero : « Voir mes projets » ; contact : « M'écrire ») ;
- budget mesuré sur les rendus : **1 % au plus de la page bureau**, 5 % au plus du premier écran mobile (bouton pleine largeur). Le cobalt a été choisi pour ne ressembler ni au teal de Relanceo ni au framboise de Kibleo.

États :
- page courante dans la navigation : `--color-text`, graisse 600, soulignement 2 px (pas de cobalt) ;
- désactivé (admin seulement) : opacité 0,5 et `cursor: not-allowed`, jamais seul indice de l'état.

### 2.2 Typographie

**Une famille : Mona Sans**, fichier local `src/fonts/mona-sans-var-latin.woff2` (déjà auto-hébergé, OFL), **graisses 400 et 600 seulement**, largeur normale (`font-stretch: 100%`, aucune variante condensée ou étendue). Repli : `system-ui, -apple-system, "Segoe UI", Roboto, sans-serif`, `adjustFontFallback: "Arial"` conservé.

Code (blog, admin) : pile système `ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`, sans fichier de police. Newsreader et JetBrains Mono sont supprimés (section 4.2).

Échelle (fluide entre 390 et 1440 px, valeurs aux deux bornes) :

| Token | Mobile 390 | Bureau 1440 | Interligne | Graisse | Usage | `clamp()` |
|---|---|---|---|---|---|---|
| `--text-display` | 40 px | 56 px | 1,05 | 600 | H1 du hero (nom), une fois par site | `clamp(2.5rem, 2.129rem + 1.524vw, 3.5rem)` |
| `--text-h1` | 32 px | 40 px | 1,1 | 600 | H1 des autres pages | `clamp(2rem, 1.814rem + 0.762vw, 2.5rem)` |
| `--text-h2` | 28 px | 32 px | 1,15 | 600 | titres de section, nom de Relanceo dans sa carte | `clamp(1.75rem, 1.657rem + 0.381vw, 2rem)` |
| `--text-h3` | 20 px | 24 px | 1,3 | 600 (400 pour le métier dans le hero) | sous-sections, lignes de liste (automatisations, services, articles) | `clamp(1.25rem, 1.157rem + 0.381vw, 1.5rem)` |
| `--text-lead` | 17 px | 19 px | 1,5 | 400 | phrase de valeur, sous-titre d'une carte projet | `clamp(1.0625rem, 1.016rem + 0.19vw, 1.1875rem)` |
| `--text-body` | 17 px | 17 px | 1,6 | 400 | texte courant | |
| `--text-small` | 15 px | 15 px | 1,5 | 400 / 600 | navigation, métadonnées, stack, intertitres de carte (600) | |
| `--text-caption` | 14 px | 14 px | 1,45 | 400 | légendes de capture, sélecteur de langue, mentions | |
| `--text-button` | 16 px | 16 px | 1 | 600 | boutons | |

Règles :
- titres : `letter-spacing: -0.02em`, `text-wrap: balance` ; paragraphes : `text-wrap: pretty` ;
- longueur de ligne : 34 em au plus pour la phrase de valeur du hero, **680 px** dans les colonnes de lecture (CV, article) ;
- aucune `text-transform: uppercase`, aucun italique de style (l'italique reste permis dans le corps d'un article, pour un titre d'œuvre par exemple) ;
- chiffres tabulaires (`font-variant-numeric: tabular-nums`) pour les dates alignées en colonne.

### 2.3 Espacements (base 4 px)

| Token | Valeur | Usage type |
|---|---|---|
| `--space-1` | 4 px | écart entre liens de navigation |
| `--space-2` | 8 px | icône et texte d'un bouton, écart titre et méta |
| `--space-3` | 12 px | écart entre boutons, nom et métier |
| `--space-4` | 16 px | écart entre lignes de liste serrées, gouttière mobile |
| `--space-5` | 20 px | marge latérale mobile, rembourrage de carte mobile |
| `--space-6` | 24 px | gouttière de grille bureau, écart entre blocs d'une carte |
| `--space-7` | 32 px | écart entre phrase de valeur et boutons, marge latérale tablette |
| `--space-8` | 40 px | marge latérale bureau, rembourrage de carte bureau, haut de section sous le filet |
| `--space-9` | 48 px | gouttière entre texte et capture dans la carte Relanceo, bas du hero |
| `--space-10` | 64 px | haut du hero bureau, bas de section mobile |
| `--space-11` | 96 px | bas de section bureau |

### 2.4 Rayons, bordures, ombres

| Token | Valeur | Usage |
|---|---|---|
| `--radius-sm` | 6 px | sélecteur de langue |
| `--radius-md` | 8 px | boutons, champs, cadre des captures, blocs de code |
| `--radius-lg` | 12 px | cartes, panneau du menu mobile |
| `--border` | `1px solid var(--color-line)` | cartes, captures, filets de section et de liste |
| `--border-control` | `1.5px solid var(--color-line-strong)` | bouton secondaire, bouton Menu |
| `--shadow-capture` | `0 1px 2px rgba(22,25,29,.05), 0 12px 32px rgba(22,25,29,.08)` | **captures de produit seulement** |
| `--shadow-popover` | `0 8px 24px rgba(22,25,29,.12)` | **panneau du menu mobile seulement** |

Aucune autre ombre. Les cartes n'ont pas d'ombre : bordure `--border` sur fond `--color-surface`.

Focus : `outline: 3px solid var(--color-accent); outline-offset: 2px;` sur `:focus-visible`, jamais supprimé.

### 2.5 Composants de base

| Composant | Spécification |
|---|---|
| Bouton principal | hauteur min. 48 px, rembourrage 0 20 px, `--radius-md`, fond `--color-accent`, texte `--color-on-accent` 16/600 ; survol `--color-accent-hover` |
| Bouton secondaire | mêmes dimensions, fond `--color-surface`, `--border-control`, texte `--color-text` ; survol fond `--color-subtle` |
| Lien externe | suffixe « ↗ » `aria-hidden`, et « (nouvel onglet) » dans le nom accessible (`dict.newTab`) |
| Lien de téléchargement | nom accessible « Télécharger mon CV (PDF) » |
| Carte | fond `--color-surface`, `--border`, `--radius-lg`, rembourrage `--space-8` (bureau) / `--space-5` (mobile) |
| Capture | `<figure>` : cadre `--border` + `--radius-md` + `--shadow-capture`, `overflow: hidden`, `aspect-ratio` fixé (pas de CLS), fond d'attente `--color-subtle` ; `<figcaption>` 14 px `--color-text-2` : source et date de capture |
| Liste à filets | `<ul>` ou `<ol>` sans puces, chaque ligne `border-top: var(--border)`, rembourrage vertical `--space-6` |
| Puce de liste dans une carte | carré 6 px `--color-text`, rayon 1 px (pas d'icône) |
| Cibles tactiles | 44 px au minimum, 48 px pour les boutons |

---

## 3. Grille et points de rupture

**Conteneur** : `max-width: 1200px`, centré, marges latérales `--space-8` (40 px) au bureau, `--space-7` (32 px) en tablette, `--space-5` (20 px) sur mobile. Largeur utile au bureau : 1120 px.

**Grille** : 12 colonnes, gouttière `--space-6` (24 px) à partir de 960 px, `--space-4` (16 px) en dessous. Usages :
- carte projet phare : 5 / 7 (texte / capture), écart `--space-9` (48 px) ;
- automatisations, Services, Stack : 4 / 8 (libellé / contenu) ;
- colonne de lecture (CV, article) : 680 px de texte, alignée à gauche du conteneur au bureau, pas centrée au milieu d'un vide.

**Points de rupture** (mobile d'abord, mêmes valeurs que la maquette) :

| Nom | Min. | Changements |
|---|---|---|
| base | 0 | une colonne ; menu repliable ; boutons du hero pleine largeur ; capture avant le texte dans une carte |
| `md` | 600 px | boutons côte à côte ; marges 32 px |
| `lg` | 960 px | navigation et langue visibles dans l'en-tête ; grilles 5/7 et 4/8 ; capture à droite |
| `xl` | 1280 px | aucun changement de mise en page : le conteneur plafonne à 1200 px |

Rendus à vérifier à chaque lot : **1440 px et 390 px**, plus un contrôle à 960 et 600 px (bascules), sans débordement horizontal.

---

## 4. Motion

### 4.1 Règle

**Aucune animation décorative.** Rien n'apparaît, ne glisse, ne s'estompe ni ne se dessine au chargement ou au défilement. Le contenu est présent dès le premier rendu serveur.

Seuls autorisés, comme retour d'interface :
- changement de couleur, de fond, de bordure ou d'épaisseur de soulignement au survol et au focus : `transition: color, background-color, border-color, text-decoration-color 150ms ease-out` ;
- ouverture du menu mobile : instantanée (aucune transition de hauteur ou d'opacité).

Interdit : `transform` animé, `opacity` d'entrée, animation liée au défilement, défilement doux (`scroll-behavior` reste `auto`), carrousel, compteur, effet machine à écrire, vidéo en lecture automatique.

Filet de sécurité global : `@media (prefers-reduced-motion: reduce) { *, *::before, *::after { transition: none !important; } }`.

### 4.2 Ce qui part (à supprimer par `frontend-developer`, lot 1)

| Élément | Fichiers ou dépendances |
|---|---|
| GSAP | dépendances `gsap`, `@gsap/react` ; tout import dans `src/site/` |
| Lenis | dépendance `lenis` |
| Moteur de motion | `src/site/motion/` en entier (`engine.ts`, `MotionProvider.tsx`, `MotionToggle.tsx`, `preference.ts`) |
| **Interrupteur « Réduire les animations »** | devenu inutile, il n'y a plus rien à réduire : composant, entrée du pied de page, clés `motion` des dictionnaires FR et EN |
| Relief 3D du hero | `src/site/home/HeroVisual.tsx`, `HeroVisual.module.css`, `src/site/home/hero-relief/` ; `public/images/hero/` (posters du relief, tuile de bruit) |
| Scènes épinglées et compteur d'étapes | `src/site/home/Scene.tsx`, clé `home.steps` |
| Onglet « Me contacter » vertical | `src/site/components/ContactTab.tsx`, clé `contactTab` ; point coloré `menu__dot` de la navigation |
| Carrousel des automatisations | `src/site/home/AutomationsCarousel.tsx` (remplacé par une liste, section 5.1) |
| Schémas de flux dessinés | `src/site/home/FlowDiagram.tsx` (remplacé par une ligne d'étapes en texte, puis par de vraies captures si l'utilisateur valide) |
| Polices de « voix » et mono | `src/fonts/newsreader-italic-var-fr.woff2`, `jetbrains-mono-400-fr.woff2` et leurs OFL ; `newsreader` et `jetbrains` dans `src/site/fonts.ts` |
| Visuels de repli du blog | `public/images/blog/blog-fallback-*` (les listes d'articles n'ont plus d'image, section 5.4) ; `BLOG_FALLBACKS` dans `src/lib/api.ts` |

À garder : `src/site/stack-logos/` jusqu'à la décision sur la section Stack (question 5), `src/site/components/Icon.tsx` pour les deux seules icônes utiles (téléchargement, éventuellement menu).

### 4.3 Performance qui en découle

- Plus aucun JS d'animation. Seul JS client attendu sur les pages publiques : le menu mobile.
- **LCP** : au bureau, la capture Relanceo (plus grande surface du premier écran) ; elle est chargée en priorité (`next/image` avec `priority` et `sizes` exacts), AVIF ≤ 120 Ko à 1440 px de large. Sur mobile, le H1 du hero.
- **CLS** < 0,05 : dimensions ou `aspect-ratio` sur toutes les images, police avec repli ajusté.
- Budgets : LCP < 2,0 s en 4G mobile simulée ; JS client propre à l'Accueil (hors socle Next) < 10 Ko compressés.

---

## 5. Pages, dans l'ordre de la refonte

Ordre : **Accueil** (lot 1, détaillé), Projets, CV + Certifications, Blog et article, Contact / services, puis 404 et admin. Une page suivante seulement après validation de la précédente (BRIEF).

### Composants globaux (lot 1)

**En-tête** (fond `--color-surface`, filet bas `--border`, hauteur 68 px bureau / 60 px mobile, **non collant** : les pages sont courtes et un en-tête fixe ne sert pas) :
- à gauche : **« Jack0237 »** seul, 17 px / 600, `--color-text`, lien vers l'accueil (`aria-label` : `dict.nav.logoAria`, « Jack0237, retour à l'accueil ») ;
- puis la navigation : Projets, CV, Blog, Contact (15 px, `--color-text-2`, cible 44 px ; page courante en `--color-text` 600 soulignée 2 px, `aria-current="page"`) ;
- à droite : sélecteur FR / EN (14 px, langue courante en 600 soulignée, `lang` sur chaque lien, groupe `aria-label` « Langue du site ») ;
- sous 960 px : un bouton « Menu » (bouton secondaire de 44 px) ouvre un panneau (`--color-surface`, `--radius-lg`, `--shadow-popover`, largeur min. 220 px, lignes de 44 px) avec les quatre liens et « English » / « Français ». Motif « disclosure » : `<button aria-expanded aria-controls>`, fermeture par Échap, par un clic sur un lien et par un clic à l'extérieur ; le focus revient au bouton. Sans animation ;
- lien d'évitement « Aller au contenu » visible au focus.

**Pied de page** (filet haut `--border`, rembourrage haut `--space-10`, bas `--space-8`, texte 15 px) :

```
+----------------------------------------------------------------------------------+
| Jack0237                         Pages            Profils           CV            |
| Dev full-stack &                 Projets          GitHub            Télécharger   |
| automatisation IA                CV               LinkedIn          mon CV (PDF)  |
|                                  Blog             X                               |
|                                  Contact          jasonngueguim@gmail.com         |
|----------------------------------------------------------------------------------|
| Mise à jour : [date]                                                  FR  EN      |
+----------------------------------------------------------------------------------+
```
Mobile : colonnes empilées dans le même ordre. Plus de bouton « Haut », plus d'interrupteur de motion.

### 5.1 Accueil (lot 1)

**Objectif** : en un écran, savoir qui, quoi, et voir la preuve ; en un défilement, comprendre l'offre et pouvoir écrire.

**Hiérarchie** (ordre du DOM = ordre de lecture) :
1. Hero : disponibilité, nom (H1), métier, phrase de valeur, 2 boutons, profils.
2. Projets (`id="projets"`) : Relanceo en carte (texte, capture réelle), puis les 3 automatisations en lignes, lien « Tous les projets ».
3. Services : titre et intro à gauche, 3 services en lignes à droite, bouton secondaire « Discuter d'une mission ».
4. Stack : outils groupés par domaine, en texte.
5. Blog : 3 derniers articles en lignes, lien « Tout le blog ».
6. Contact (`id="contact"`) : invitation, « M'écrire », « Télécharger mon CV », profils.

**Wireframe bureau (1440 px, conteneur 1200 px)** :

```
+--------------------------------------------------------------------------------------+
| Jack0237    Projets  CV  Blog  Contact                                     FR  EN    |  en-tête 68
+--------------------------------------------------------------------------------------+
|                                                                                      |  64
| Disponible en CDI et en freelance                         (15, texte-2)              |
| Wilfried NGUEGUIM                                         (display 56 / 600)         |
| Dev full-stack & automatisation IA                        (h3 24 / 400, texte-2)     |
| Je construis des applis web et mobiles, et des            (lead 19, max 34 em)       |
| automatisations n8n et IA. [phrase 2, question 2]                                    |
| [ Voir mes projets ]  [ Me contacter ]                    (principal, secondaire)    |
| GitHub   LinkedIn   X   jasonngueguim@gmail.com           (15, liens soulignés)      |
|                                                                                      |  48
|--------------------------------------------------------------------------------------|  filet
| Projets (h2 32)                                                   Tous les projets   |
| +----------------------------------------------------------------------------------+ |
| | SaaS, en production       |  +------------------------------------------------+ | |
| | Relanceo (h2 32)          |  |                                                | | |
| | Le suivi des factures...  |  |   capture réelle relanceo.cloud, 16:10         | | |  carte 5/7
| | Le problème (15/600)      |  |   (tableau de bord si compte de démo, Q1)      | | |  premier écran :
| | Relancer un client...     |  |                                                | | |  la carte commence
| | Ce que ça fait            |  +------------------------------------------------+ | |  vers y = 670
| | - Suit chaque facture...  |  relanceo.cloud, page d'accueil, capturée le ...   | |
| | - Arrête les relances...  |                                                    | |
| | - Permet de travailler... |                                                    | |
| | Stack : React, TypeScript, Node.js, Fastify, PostgreSQL, Docker                | |
| | [ Voir Relanceo en ligne ↗ ]                                                   | |
| +----------------------------------------------------------------------------------+ |
|                                                                                      |  48
| Automatisations n8n / IA (h3 24)                                                     |
|--------------------------------------------------------------------------------------|
| Blog automatique (h3 20)        | J'envoie un sujet à un bot Telegram. Gemini...     |  ligne 4/8
| n8n, Gemini, PostgreSQL,        | Telegram > Gemini > API > Lien      (15, texte-2)  |
| Telegram (15, texte-2)          |                                                    |
|--------------------------------------------------------------------------------------|
| Recaps manga en vidéo           | J'envoie le titre d'un manga...                    |
| ...                             | Telegram > Pages > Gemini > Voix off > ...         |
|--------------------------------------------------------------------------------------|
| Pipeline éditorial Flux         | Chaque matin, le workflow lit...                   |
| ...                             | Chaque matin > RSS > Doublons > ...                |
|                                                                                      |  96
|--------------------------------------------------------------------------------------|
| Services (h2)                   | Sites et applis web (h3 20)                        |  4/8
| [intro d'une phrase]            | Un site rapide ou une application métier...        |
| [ Discuter d'une mission ]      | React, Next.js, Node.js, PostgreSQL                |
|                                 |----------------------------------------------------|
|                                 | Applis mobiles                                     |
|                                 |----------------------------------------------------|
|                                 | Automatisations n8n / IA                           |
|                                                                                      |  96
|--------------------------------------------------------------------------------------|
| Stack (h2)                      | Front        React, Next.js, TypeScript            |  4/8, liste de
| Les outils derrière les         | Back         Node.js, Fastify, Express, PostgreSQL |  définitions
| projets de cette page.          | Mobile       React Native, Expo, Flutter           |
|                                 | Automatisation / IA   n8n, API Gemini              |
|                                 | Infra        Docker, Traefik [liste à revoir, Q5]  |
|                                                                                      |  96
|--------------------------------------------------------------------------------------|
| Blog (h2)                                                            Tout le blog    |
|--------------------------------------------------------------------------------------|
| [Titre de l'article] (h3 20, lien)                                 [date]            |
| [durée] min de lecture · en anglais (15, texte-2)                                    |
|--------------------------------------------------------------------------------------|
| [Titre] ...                                                        ...               |
|--------------------------------------------------------------------------------------|
| [Titre] ...                                                        ...               |
|                                                                                      |  96
| +----------------------------------------------------------------------------------+ |
| | Parlons-en (h2)                                                                  | |  carte contact
| | [Une phrase : poste, mission ou projet ; ce qu'il est utile d'envoyer]           | |  id="contact"
| | [ M'écrire ]  [ Télécharger mon CV ]                                             | |
| | jasonngueguim@gmail.com · GitHub · LinkedIn · X                                  | |
| +----------------------------------------------------------------------------------+ |
+--------------------------------------------------------------------------------------+
| pied de page                                                                         |
+--------------------------------------------------------------------------------------+
```

Le séparateur « > » du wireframe est rendu dans le site par une liste ordonnée en ligne (`<ol>`), avec une flèche « → » `aria-hidden` entre les étapes et un nom accessible repris de `diagramLabel`.

**Wireframe mobile (390 px)** :

```
+------------------------------+
| Jack0237            [ Menu ] |  60
+------------------------------+
| Disponible en CDI et en      |  40
| freelance                    |
| Wilfried                     |  display 40
| NGUEGUIM                     |
| Dev full-stack &             |  h3 20
| automatisation IA            |
| Je construis des applis...   |  lead 17
| [     Voir mes projets     ] |  pleine largeur
| [       Me contacter       ] |
| GitHub  LinkedIn  X          |
| jasonngueguim@gmail.com      |
|------------------------------|
| Projets      Tous les projets|
| +--------------------------+ |
| | [capture recadrée 4:3,   | |  capture en premier
| |  titre lisible]          | |
| | légende                  | |
| | SaaS, en production      | |
| | Relanceo                 | |
| | Le suivi des factures... | |
| | Le problème / Ce que ça  | |
| | fait / Stack             | |
| | [Voir Relanceo en ligne] | |
| +--------------------------+ |
| Automatisations n8n / IA     |
| ---------------------------- |
| Blog automatique             |
| n8n, Gemini, ...             |
| J'envoie un sujet...         |
| Telegram → Gemini → API →    |
| Lien                         |
| ---------------------------- |
| (x2)                         |
|------------------------------|
| Services, intro              |
| 3 lignes                     |
| [ Discuter d'une mission ]   |  bouton après la liste
|------------------------------|
| Stack : 5 groupes            |
|------------------------------|
| Blog          Tout le blog   |
| 3 lignes (date sous le titre)|
|------------------------------|
| Parlons-en                   |
| [        M'écrire        ]   |
| [ Télécharger mon CV ]       |
+------------------------------+
```

**Détail par bloc** :

- **Hero** : rembourrage 64 / 48 px (bureau), 40 / 32 px (mobile). Pas de photo, pas de visuel, pas de fond : la capture de la section suivante est l'image du premier écran. « Voir mes projets » vers `#projets` ; « Me contacter » vers `#contact` (puis `/contact` si la page est créée, question 7). Le hero ne répète pas « Jack0237 » (l'en-tête le porte).
- **Carte Relanceo** : méta « SaaS, en production » (15, `--color-text-2`, sans capitales ni numéro) ; intertitres « Le problème », « Ce que ça fait », « Stack » en 15 / 600 ; bouton secondaire externe. Capture : `<figure>` 16:10, `alt` décrivant ce qu'on voit, légende « [source], capturée le [date] ». Mobile : capture recadrée en 4:3 sur la zone lisible, **fichier dédié** fourni par le curateur (pas le recadrage CSS par marges négatives de la maquette). Avec un compte de démonstration : « Données de démonstration » dans la légende.
- **Automatisations** : trois lignes à filets, grille 4/8. Variante actuelle « texte » : nom, stack, description, ligne d'étapes. Variante « capture » (si la question 3 est validée) : la ligne passe en 5/7 avec la capture du workflow n8n à droite, légendée ; la ligne d'étapes reste (elle explique la capture). La note « Les articles de la scène Blog, plus bas... » devient [« Les articles de la section Blog, plus bas, arrivent par ce chemin. »].
- **Services** : 3 lignes (h3 / 600, texte 17, stack 15 `--color-text-2`). Pas de carte, pas d'icône, pas de numéro. « Discuter d'une mission » est **secondaire** (le principal de la zone est « M'écrire », plus bas).
- **Stack** : `<dl>` à filets, libellé de groupe 15 / 600, outils en texte 17. Pas de logos dans la proposition par défaut (question 5) : un nom se lit et se cherche, un logo monochrome de 20 px ne prouve rien de plus. La liste doit correspondre aux projets montrés (ce site n'utilise plus Firebase depuis le 2026-09-27 : à retirer ou à justifier par un autre projet) [`content-writer`].
- **Blog** : 3 lignes, titre en lien (h3, `--color-text`, souligné au survol), méta 15 : date (`<time>`, à droite et en `tabular-nums` au bureau, sous le titre sur mobile), durée de lecture, « en anglais » si la langue de l'article diffère de la page (texte simple, pas de badge). **Pas d'image** : la liste sert à choisir un article, une image n'y aide pas.
- **Contact** : carte `--color-surface`. « M'écrire » est un `mailto:` (bouton principal) ; l'adresse est aussi écrite en clair pour être copiée. « Télécharger mon CV » secondaire, vers `/CV-Wilfried-NGUEGUIM.pdf`. Le téléphone n'apparaît pas (BRIEF).

**Textes à reprendre** (`content-writer`, `docs/CONTENT.md`, FR et EN) : retirer `fig`, `voice`, `steps`, `signature`, `contactTab`, `motion` ; remplacer « Ce que je livre tourne en production » (proposition : « Mon dernier produit, Relanceo, est en ligne. », question 2) ; intro des Services et phrase du Contact sans slogan ; libellé « M'écrire » ; phrase de disponibilité « Disponible en CDI et en freelance ».

**États** :

| Bloc | Source | Chargement | Vide | Erreur de l'API |
|---|---|---|---|---|
| Hero, Projets, Services, Stack, Contact | dictionnaire statique | aucun (rendu serveur) | sans objet | sans objet |
| Capture | fichier local | cadre au bon ratio sur `--color-subtle`, pas de squelette animé | sans objet | si l'image ne charge pas : le cadre garde son ratio, l'`alt` s'affiche, la légende reste |
| Blog | `getLatestPosts(3)`, ISR 300 s | aucun visible : rendu serveur, pas de squelette | « Aucun article à afficher pour le moment. » et lien « Voir le blog » | au premier rendu, `readList` renvoie `[]` : même message que le vide, formulé pour rester vrai dans les deux cas ; pendant une régénération ISR, l'erreur conserve la version précédente en cache et le visiteur ne voit rien |

Le message vide n'est ni entre guillemets ni en italique. La section garde son titre et son filet.

### 5.2 Projets (lot 2)

**Objectif** : comparer les projets et ouvrir celui qui intéresse. **Principes** : Relanceo reprend la carte de l'Accueil (même composant) ; les automatisations suivent en lignes plus détaillées (ajouter Ad Studio **sans nom de client**, BRIEF) ; les autres projets de l'API (`getProjects`) en liste à filets : titre, description, catégorie et statut en texte, tags en texte 15, lien. Capture seulement si `image` est une vraie capture du projet. Pas de filtres tant qu'il y a moins de dix projets.

```
| Projets (h1 40)                                                          |
| [une phrase d'intro]                                                     |
| +----------------------------------------------------------------------+ |
| | carte Relanceo (identique à l'Accueil)                               | |
| +----------------------------------------------------------------------+ |
| Automatisations n8n / IA (h2)                                            |
| ------------------------------------------------------------------------ |
| nom + stack           | description, étapes, [capture du workflow]      |
| ------------------------------------------------------------------------ |
| Autres projets (h2)                                                      |
| ------------------------------------------------------------------------ |
| Titre (h3) · catégorie · statut     | description          | Voir ↗     |
```

États : vide « Aucun autre projet publié pour le moment. » ; erreur : aujourd'hui confondue avec le vide (`readList` renvoie `[]`). Recommandation pour le lot 2 : faire remonter l'échec (par exemple `{ items, ok }`) pour afficher « La liste des projets n'a pas pu être chargée. Réessayez plus tard. » avec un lien vers GitHub. Relanceo et les automatisations restent visibles dans tous les cas (statiques).

### 5.3 CV + Certifications (lot 3, rigueur de la direction C « Index »)

**Objectif** : lire un parcours vite, télécharger le PDF. **Principes** : une colonne de 680 px ; bouton principal « Télécharger mon CV (PDF) » en haut ; bio longue ; expériences en liste (poste et entreprise à gauche, dates à droite en `tabular-nums`, description) ; compétences en texte groupé, **sans niveau** (le champ `level` de l'API n'est plus affiché) ; certifications en liste (titre, organisme, date, « en cours » en texte). Les intitulés hérités en anglais (« System Logs / Experience ») disparaissent.

```
| CV (h1)                                       [ Télécharger mon CV ]     |
| [bio longue, 680 px]                                                     |
| Expérience (h2) --------------------------------------------------------- |
| Poste, Entreprise                                          [dates]        |
| description                                                               |
| Compétences (h2) -------------------------------------------------------- |
| Front   React, ...                                                        |
| Certifications (h2) (id="certifications") ------------------------------- |
| Titre · Organisme                                   [date] · en cours     |
```

États : chaque liste vide affiche sa phrase actuelle (« Aucune expérience publiée pour le moment. », etc.) en texte simple ; erreur : même traitement que 5.2. Le calendrier GitHub n'est pas repris (question 6) : un lien [« Mon activité sur GitHub »] le remplace.

### 5.4 Blog et article (lot 4, rigueur de C)

**Objectif** : parcourir puis lire confortablement. **Principes** :
- index : liste à filets comme sur l'Accueil, tous les articles, date à droite, sans image, mention « en anglais » ; pas de pagination sous 30 articles ;
- article : colonne de 680 px, H1 40, méta (date, durée, langue), image de couverture **seulement si c'est une vraie image** (pas de repli décoratif), corps 17 / 1,7 ; titres internes h2 28 et h3 20 ; code en pile mono système 15 px sur `--color-subtle`, `--radius-md`, défilement horizontal ; liens soulignés ; citations : filet gauche 3 px `--color-line-strong`, texte droit (pas d'italique) ; lien « Tout le blog » en haut ; attribut `lang` de l'article posé sur `<article>`.

```
| Blog (h1)                                                                |
| [une phrase]                                                             |
| ------------------------------------------------------------------------ |
| Titre de l'article (h3, lien)                                   [date]   |
| [durée] min de lecture · en anglais                                      |
| ------------------------------------------------------------------------ |
```

États : index vide « Aucun article publié pour le moment. » ; erreur : comme 5.2 ; article inexistant : 404 réelle (déjà en place).

### 5.5 Contact / services (lot 5)

**Décision 2026-12-05 : pas de page dédiée**, ce contenu vit dans la section contact de l'Accueil (lot 1). Ce qui suit sert de référence pour cette section. **Objectif** : donner envie d'écrire et dire quoi envoyer. **Principes** : ~~page `/contact`~~ ; reprend les 3 services en lignes plus détaillées (ce que je fais, pour qui, comment je travaille, stack) ; bloc « Me joindre » : e-mail en clair et bouton `mailto:` principal, CV, LinkedIn ; [liste courte de ce qu'il est utile d'envoyer]. Pas de formulaire (aucun service d'envoi prévu, contact par e-mail validé). États : page statique, aucun.

```
| Contact (h1)                                                             |
| [phrase]                                    | Me joindre                 |
| Services (h2) ----------------------------- | jasonngueguim@gmail.com    |
| Sites et applis web : pour qui, comment     | [ M'écrire ]               |
| Applis mobiles                              | [ Télécharger mon CV ]     |
| Automatisations n8n / IA                    | LinkedIn ↗                 |
```

### 5.6 404 et admin (lot 5)

- 404 : H1 « Page introuvable », une phrase, lien « Retour à l'accueil » ; en-tête et pied de page normaux.
- Admin (client, `noindex`) : tokens appliqués, pas de mise en scène. États réels : chargement (texte « Chargement… » dans la zone concernée, pas d'indicateur animé), erreur (message en `--color-danger` et bouton « Réessayer »), succès (message texte en `--color-text`).

---

## 6. Brief d'assets pour `visual-asset-curator`

Règles : **captures réelles d'abord**, jamais d'image générique (code flou, réseau lumineux, mains sur clavier) ni d'illustration générée ; aucune donnée ou marque de client visible (en particulier Ad Studio) ; licences et provenance consignées dans `docs/ASSETS.md` ; sources PNG en 2x, livraison AVIF avec repli WebP ; noms en kebab-case ; légende (source et date) fournie avec chaque capture.

| # | Asset | Emplacement | Spécification | Source |
|---|---|---|---|---|
| 1 | **Relanceo, page publique** | Accueil et Projets, carte Relanceo | navigateur 1440 x 900 à DPR 2 (source 2880 x 1800), sans barre d'outils ; recadrage mobile 4:3 (1200 x 900) centré sur le titre et le bouton ; AVIF ≤ 120 Ko à 1440 px de large, déclinaisons 720 et 1080 px | https://relanceo.cloud/ ; base existante `docs/directions/assets/relanceo-accueil-1440.jpg` (1x), à refaire en 2x |
| 2 | **Relanceo, tableau de bord** (prioritaire si accepté, question 1) | remplace ou complète le n° 1 | même format ; compte de démonstration, factures et clients fictifs mais vraisemblables, aucune donnée réelle ; légende « Données de démonstration » | app.relanceo.cloud, compte fourni par l'utilisateur |
| 3 | **Workflows n8n**, 3 captures : blog automatique, recaps manga, Flux (question 3) | Accueil (variante « capture »), Projets | éditeur n8n en thème clair, canevas cadré sur le chemin principal, lisible à 560 px de large ; 16:10, source 3200 x 2000 ; masquer noms de credentials, URL de webhook, ID de chat Telegram, clés, noms de clients (aplat `--color-subtle` net, pas de pixellisation partielle) | n8n.siperizer.com, ou exports JSON du vault réimportés sur une instance locale |
| 4 | **Sorties des automatisations** (facultatif, lot 2) | page Projets | un message du bot Telegram (lien d'article), une image de vidéo de recap 9:16 ; mêmes règles de masquage | captures réelles |
| 5 | **Image OG** FR et EN | partage social, Accueil (puis gabarit pour les autres pages) | PNG 1200 x 630 ≤ 200 Ko ; fond `#FAFAF8` ; à gauche « Wilfried NGUEGUIM » Mona Sans 600 64 px `#16191D`, « Dev full-stack & automatisation IA » 32 px `#4A535E`, « jack0237.com » 28 px `#2846C4` ; à droite la capture n° 1 ou n° 2 recadrée, cadre 1 px `#E3E1DB`, rayon 8 px ; marges ≥ 64 px ; lisible réduite à 600 px de large | création à partir des captures ; remplace `public/og/og-home-*.png` |
| 6 | **Favicon et icônes d'app** | onglet, écran d'accueil, manifest | monogramme **« J »** en Mona Sans 600 largeur normale, cohérent avec la marque texte « Jack0237 » de l'en-tête ; version de base : carré `#16191D` à rayon 6/32, « J » `#FAFAF8` ; montrer aussi la variante sur fond cobalt `#2846C4` (choix utilisateur, question 8) ; lisible à 16 px ; aucun point coloré | SVG, ICO (16 et 32), PNG 180 (apple-touch), 192, 512, 512 « maskable » (zone sûre 80 %) ; manifest `theme_color` et `background_color` `#FAFAF8` ; remplace `public/icon*`, `favicon.ico`, `apple-touch-icon.png` |
| 7 | **Icônes d'interface** | boutons | deux au plus : téléchargement, éventuellement menu ; trait 1,5 px, 20 px, `currentColor` | Lucide (ISC) ; les profils restent des liens texte |

À retirer après vérification qu'ils ne servent plus : `public/images/hero/*`, `public/images/blog/blog-fallback-*`, `public/images/portrait/portrait-desature-800.webp` (sauf usage décidé sur la page CV), anciennes images OG et icônes. `src/Assets/profile.jpg` reste (source).

---

## 7. Plan de lots pour `frontend-developer`

Chaque lot se termine par : rendus 1440 et 390 px (plus 960 et 600 px pour les bascules) dans `docs/screenshots/v2/`, aucun débordement horizontal, contrôle axe sans violation, contrastes des états vérifiés, aucun U+2014 dans les textes publics (`grep -rnP '\x{2014}' src`), `npm run build` réussi, budgets de la section 4.3 mesurés. Le rapport sépare vérifié dans le navigateur / vérifié par build ou outil / non vérifié (`docs/LECONS-EQUIPE.md`).

| Lot | Contenu | Dépend de |
|---|---|---|
| **1. Socle + Accueil** | `tokens.css` réécrit (section 2) ; `globals.css` et `home.css` réécrits ; `fonts.ts` réduit à Mona Sans ; en-tête « Jack0237 », menu mobile en disclosure, pied de page (section 5) ; suppressions de la section 4.2 (`gsap`, `@gsap/react`, `lenis` retirés de `package.json`) ; Accueil FR et EN (section 5.1) avec la capture n° 1 ; manifest et `theme-color` `#FAFAF8` ; métadonnées OG branchées sur l'asset n° 5 dès sa livraison. `LegacyShell` doit continuer à fonctionner avec le nouvel en-tête et le nouveau pied de page (le contenu hérité garde son style jusqu'à son lot) | textes `content-writer` (5.1), assets n° 1, 5, 6 |
| 2. Projets | section 5.2, composant de carte partagé avec l'Accueil, remontée d'erreur de `readList` | lot 1 validé ; assets n° 3 et 4 si validés |
| 3. CV + Certifications | section 5.3 | lot 2 validé |
| 4. Blog et article | section 5.4, styles du Markdown | lot 3 validé |
| 5. Contact, 404, admin, nettoyage | sections 5.5 et 5.6 ; suppression de `LegacyShell`, `legacy.css`, `bootstrap`, `react-bootstrap`, `react-icons` s'ils ne servent plus, et des assets marqués à retirer en section 6 | lot 4 validé |

Règle de livraison proposée : la branche `redesign/v2` n'est pas mise en production tant que les pages héritées n'ont pas été refaites, pour ne pas montrer deux systèmes visuels (question 4).

---

## 8. Suivi de la refonte

| Page | Statut | Date | Notes |
|---|---|---|---|
| Direction et socle (tokens, typo, grille, motion) | Direction A validée, `DESIGN.md` réécrit | 2026-12-05 | Implémentation au lot 1 |
| Accueil | À faire | | Lot 1 |
| Projets | À faire | | Lot 2 |
| CV + Certifications | À faire | | Lot 3 |
| Blog et article | À faire | | Lot 4 |
| Contact / services | Section de l'Accueil (pas de page) | 2026-12-05 | Lot 1 |
| 404, admin | À faire | | Lot 5 |

---

## 9. Questions ouvertes

**Réponses de l'utilisateur (2026-12-05)** : arbitrages pris par la direction tous validés (en-tête non collant, stack en texte sans Firebase, listes d'articles sans images, calendrier GitHub remplacé par un lien, pas de formulaire). Q2 : `content-writer` propose 2 ou 3 variantes de la phrase de valeur, l'utilisateur choisit. Q4 : mise en production **quand toutes les pages sont refaites**. Q5 : **texte**, Firebase retiré. Q6 : **lien vers le profil GitHub**. Q7 : **section de l'Accueil seulement**, pas de page `/contact` (le lien « Contact » du menu mène à l'ancre de la section ; le lot 5 ne crée pas la page et redirige `/contact` vers `/#contact` si l'URL existe). Restent ouvertes : Q1, Q3, Q8 (défaut : « J » clair sur encre), Q9.

1. **Capture du tableau de bord Relanceo** avec un compte de démonstration (app.relanceo.cloud) : possible ? Sinon la page publique reste l'image principale.
2. **Phrase de valeur** : « Mon dernier produit, Relanceo, est en ligne. » à la place de « Ce que je livre tourne en production » : à valider (avec `content-writer`).
3. **Automatisations** : remplacer les schémas par de vraies captures des workflows n8n (secrets et clients masqués) ? Par défaut : ligne d'étapes en texte, sans image.
4. **Mise en production** : attendre que toutes les pages soient refaites (recommandé), ou publier l'Accueil seul plus tôt, à côté des pages héritées encore sombres ?
5. **Section Stack** : texte seul (proposé) ou rangée de logos monochromes comme prévu au BRIEF ? Et la liste : retirer Firebase, ajouter Next.js, TypeScript, Fastify ?
6. **Calendrier GitHub** sur la page CV : abandonné au profit d'un lien vers le profil GitHub, d'accord ?
7. **Contact** : page dédiée `/contact` (lot 5) ou section de l'Accueil seulement ?
8. **Favicon** : « J » clair sur encre (proposé) ou sur cobalt ?
9. **Articles du blog** : générés en anglais avec des titres en capitales ; dans une liste sobre, les capitales crient. Faire évoluer le workflow n8n (casse normale, éventuellement version française) ?
