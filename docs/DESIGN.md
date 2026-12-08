# DESIGN.md : charte « Jaune signal », disposition fusionnée (refonte 2)

Source de vérité visuelle de l'équipe. Réécrit par `design-director` le 2026-12-05 après le choix de l'utilisateur parmi les chartes colorées (`docs/BRIEF.md`, « Refonte 2 », paragraphe « Choix du 2026-12-05 parmi les chartes colorées »). Remplace la direction A « Produit clair » (fond blanc, accent cobalt sous 1 %), abandonnée ; elle reste dans l'historique git (commit `3dcc0be` et suivants).

Pièces liées :
- **maquette de référence** : `docs/directions/v2-couleur/d-final.html`, rendus `d-final-1440.png` et `d-final-390.png` ;
- maquettes sources : `a-cobalt-plein.html` (disposition du hero et des Projets), `c-jaune-signal.html` (tout le reste) et leur comparatif `docs/directions/v2-couleur/README.md` ;
- textes : `docs/CONTENT.md` (V3 validée), assets : `docs/ASSETS.md`.

Conventions : aucun tiret cadratin (U+2014) dans les textes publics ; aucun chiffre, client ou témoignage inventé ; les composants n'utilisent que les tokens de la section 2, jamais une valeur brute. En cas d'écart entre ce document et la maquette, ce document fait foi.

---

## 1. Charte

### 1.1 Positionnement

Le portfolio d'un développeur qui livre des produits : en dix secondes, un recruteur, un client freelance ou un pair technique sait qui est Wilfried NGUEGUIM, ce qu'il construit, voit la preuve (Relanceo en ligne, en capture réelle) et sait comment le joindre. La marque se reconnaît au premier écran : **un aplat jaune signal, de l'encre, du papier**, comme un panneau ou un manuel de chantier. Pas de néon, pas de dégradé, pas d'effet.

Chaque élément sert à **lire, comparer, agir ou prouver**. Sinon il part.

### 1.2 Adjectifs

| Ce qu'on vise | Ce qu'on refuse |
|---|---|
| affirmé (couleur posée en surfaces, contraste fort) | fade, « fil de fer », tout blanc-gris |
| franc (aplats, filets nets, bordure encre de 2 px) | lueurs, dégradés, glassmorphism, ombres floues |
| factuel (ce qui existe, avec sa source) | slogans sentencieux, chiffres inventés |
| lisible (deux familles, échelle courte) | titres géants pleine largeur, capitales condensées |
| immobile (rien ne bouge sans action) | animation au défilement, scène épinglée |

### 1.3 Ce que le site n'est pas

- Pas de mot géant pleine largeur ni de titre en capitales forcées par CSS.
- Pas d'italique serif de « voix », pas de micro-étiquettes monospace (« ÉTAPE 01 »), pas de cartes numérotées 01 / 02 / 03.
- Pas de décor de grille (lignes, croix « + », connecteurs à points).
- Pas de néon, de dégradé (le hero coupé en deux de C n'est pas repris : la bande jaune est pleine largeur), de halo, de fond 3D ou de particules.
- Pas d'onglet flottant, pas de pastille de statut lumineuse.
- Pas de grille de trois cartes identiques : les listes courtes sont des lignes à filets.
- Pas de faux cadre de navigateur : la capture est montrée telle quelle, sur sa plaque, légendée.
- Pas de barres de niveau de compétence.
- Pas de thème sombre alterné : un seul thème (`color-scheme: light`) ; les sections encre (Stack, pied de page) font partie de la page.
- **Relanceo sans mention de gratuité** dans les textes du site (décision `content-writer`, commit `82d1425`).

### 1.4 Dosage mesuré sur la maquette (1440 px)

Jaune environ 25 % de la page (bande du haut, bandeau Contact, pastilles), encre environ 20 % (Stack, pied de page, boutons), papier et blanc le reste. **Deux bandes jaunes au plus par page** (haut et appel final) et **une seule section encre** en plus du pied de page.

---

## 2. Tokens

Fichier : `src/app/tokens.css`, réécrit. Nommage conservé (`--color-*`, `--space-*`, `--radius-*`, `--text-*`).

### 2.1 Couleurs

| Token | Hex | Rôle |
|---|---|---|
| `--color-brand` | `#FFD43B` | Jaune signal : fond de la bande du haut (en-tête + hero + titre Projets) et du bandeau Contact ; pastilles (méta, étapes) ; texte des boutons primaires ; libellés de groupe sur encre ; focus sur encre |
| `--color-brand-pale` | `#FFF3C4` | Plaque derrière la capture produit |
| `--color-brand-deep` | `#E8BC1E` | Réserve (n'est plus utilisé par le logo depuis le 2026-12-07) |
| `--color-ink` | `#16140F` | Encre : fond des boutons primaires, bordure des secondaires, bordure de carte et de capture, section Stack, pied de page, logo |
| `--color-ink-2` | `#3A362C` | Survol du bouton primaire |
| `--color-bg` | `#F7F5EE` | Papier : fond de page par défaut |
| `--color-surface` | `#FFFFFF` | Cartes (Relanceo), panneau du menu mobile |
| `--color-text` | `#16140F` | Texte sur jaune, papier, blanc, jaune pâle |
| `--color-text-2` | `#57534A` | Texte secondaire (stack, légendes, intros) **sur papier, blanc ou jaune pâle uniquement** |
| `--color-text-on-ink` | `#F7F5EE` | Texte sur encre |
| `--color-text-2-on-ink` | `#B8B2A3` | Texte secondaire sur encre |
| `--color-line` | `#D9D3C2` | Filets entre lignes sur papier ou blanc (décoratifs) |
| `--color-line-on-ink` | `#3A362C` | Filets sur encre |
| `--color-danger` | `#B42318` | Erreurs de l'admin seulement |

Supprimés : `--color-accent`, `--color-accent-hover`, `--color-on-accent` (cobalt), `--color-subtle`, `--color-line-strong`.

**Contrastes (WCAG 2.2, luminance relative ; ceux du rendu mesurés sur la maquette, minimum relevé 7,0:1)** :

| Paire | Ratio | Usage |
|---|---|---|
| encre / jaune | 12,9:1 | texte de la bande du haut et du bandeau Contact, pastilles |
| jaune / encre | 12,9:1 | bouton primaire, libellés Stack, focus sur encre |
| jaune / `#3A362C` | 8,5:1 | bouton primaire au survol |
| encre / papier, blanc, jaune pâle | 16,9 / 18,4 / 16,5:1 | texte courant |
| `#57534A` / papier, blanc, jaune pâle | 7,0 / 7,7 / 6,9:1 | texte secondaire |
| `#57534A` / jaune | 5,4:1 | **interdit quand même** : sur jaune, tout le texte est en encre |
| papier / encre ; `#B8B2A3` / encre | 16,9 ; 8,7:1 | Stack, pied de page |
| encre / `#E8BC1E` | 10,2:1 | réserve (ancien « J » de la touche jaune) |
| `#B42318` / papier, blanc | 6,0 / 6,6:1 | erreurs admin |

Règles :
- **Le jaune n'est jamais une couleur de texte ni de trait sur papier ou blanc** (1,3:1). Sur ces fonds, il n'existe qu'en aplat portant du texte encre (pastilles, plaque) ou en soulignement épais d'un texte encre (titres d'articles, citations).
- Les filets `--color-line` (1,4:1) sont décoratifs ; tout ce qui est interactif a une bordure encre (≥ 3:1 exigé, 12,9:1 ou plus obtenu).
- Focus : `--color-focus` vaut l'encre par défaut et le jaune dans les sections encre (variable redéfinie localement sur `.section--ink` et le pied de page). Sans cette redéfinition, le contour encre disparaît sur l'encre.

### 2.2 Typographie

| Rôle | Famille | Graisses | Fichier (OFL 1.1) |
|---|---|---|---|
| Titres h1 à h4 de 20 px et plus, logotype « Jack0237 » | **Bricolage Grotesque** | 700 seulement | `src/fonts/bricolage-grotesque-700-latin.woff2` + `src/fonts/OFL-bricolage-grotesque.txt` |
| Texte, boutons, navigation, intertitres de 15 px, libellés | **Mona Sans** (variable, déjà en place) | 400 et 600 | `src/fonts/mona-sans-var-latin.woff2` (inchangé) |

- Source de Bricolage : `docs/directions/v2-couleur/fonts/BricolageGrotesque-Bold.ttf` et `BricolageGrotesque-OFL.txt` (Copyright 2022 The Bricolage Grotesque Project Authors). À convertir en WOFF2 sous-ensemble latin, par exemple : `pyftsubset BricolageGrotesque-Bold.ttf --unicodes="U+0000-00FF,U+0131,U+0152-0153,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212" --layout-features='*' --flavor=woff2 --output-file=bricolage-grotesque-700-latin.woff2` (fonttools + brotli ; cible ≤ 40 Ko). La graisse 400 de la maquette C n'est pas reprise.
- Bricolage seulement à **20 px et plus**. En dessous (intertitres « Le problème », libellés de la Stack, titres de colonnes du pied de page), Mona Sans 600.
- Aucune autre police : Young Serif n'est pas retenue ; code des articles en pile mono système.
- Dates : `font-variant-numeric: tabular-nums`.

**Échelle** (bureau ≥ 960 px / mobile < 960 px, en px) :

| Token | Bureau | Mobile | Interligne | Famille, graisse | Usage |
|---|---|---|---|---|---|
| `--text-display` | 72 | 44 | 1,02 | Bricolage 700, `-0.01em` | H1 du hero (une ligne au bureau) |
| `--text-h1` | 56 | 40 | 1,05 | Bricolage 700, `-0.01em` | H1 des autres pages, « Parlons-en » |
| `--text-h2` | 48 | 36 | 1,08 | Bricolage 700, `-0.01em` | titres de section (Projets, Services, Stack, Blog) |
| `--text-h2-card` | 44 | 36 | 1,08 | Bricolage 700 | nom du projet dans la carte |
| `--text-h3` | 32 | 26 | 1,1 | Bricolage 700 | sous-bloc (« Automatisations n8n / IA ») |
| `--text-h4` | 24 | 22 | 1,25 | Bricolage 700 | nom d'automatisation, de service (26 px pour les services au bureau) |
| `--text-job` | 23 | 20 | 1,3 | Mona 600 | métier sous le H1 |
| `--text-lead` | 19 | 18 | 1,55 | Mona 400 | phrase de valeur, sous-titre de carte, texte du Contact |
| `--text-body` | 17 | 17 | 1,6 | Mona 400 | texte courant |
| `--text-small` | 15 | 15 | 1,5 | Mona 400 ou 600 | méta, stack, navigation, pied de page, pastilles |
| `--text-caption` | 14 | 14 | 1,45 | Mona 400 ou 600 | légendes, étapes, sélecteur de langue |
| `--text-button` | 16 | 16 | 1 | Mona 600 | boutons |

Mesures : phrase de valeur ≤ 36 em, texte du Contact ≤ 38 em, colonne de lecture 680 px. `text-wrap: balance` sur les titres, `pretty` sur les paragraphes.

### 2.3 Espacements, rayons, bordures

- Base 4 px : `--space-1` (4) à `--space-11` (96) inchangés, plus `--space-12: 104px` (rembourrage vertical des sections au bureau).
- Rayons : `--radius-pill: 4px` (pastilles, capture), `--radius-sm: 6px` (boutons, plaque, menu), `--radius-md: 8px` (cartes, logo).
- Bordures : `--border-ink: 2px solid var(--color-ink)` (cartes, boutons secondaires, capture, menu), `--border: 1px solid var(--color-line)` (filets).
- **Aucune ombre** : le relief vient de la bordure encre et du chevauchement. `--shadow-capture` et `--shadow-popover` sont supprimés.
- Cibles tactiles ≥ 44 px ; boutons 48 px de haut.

---

## 3. Grille et points de rupture

| | < 600 | 600 à 959 | ≥ 960 |
|---|---|---|---|
| Conteneur | fluide | fluide | 1200 px max (contenu 1120) |
| Marge latérale | 20 px | 32 px | 40 px |
| Colonnes | 1 | 1 | 12, gouttière 24 |
| Rembourrage vertical des sections | 64 | 64 | 104 |
| Chevauchement de la carte (`--overlap`) | 96 | 96 | 120 |

Gabarits au bureau : **carte projet 5/7** (écart 56) ; **ligne d'automatisation 4/8** (écart 40) ; **section « split » 4/8** (titre + intro + bouton à gauche, lignes à droite, écart 56). Sous 960 px, tout passe en une colonne dans l'ordre du DOM. Rendus à vérifier : 1440 et 390 px, plus 960 et 600 px (bascules), sans débordement horizontal.

---

## 4. Composants

**Boutons** (48 px, rembourrage 0 22 px, `--radius-sm`, bordure 2 px, Mona 600 16 px, icône éventuelle après le texte) :
- **primaire** : fond encre, texte jaune ; survol fond `#3A362C`. Un seul primaire par zone visible.
- **secondaire** : transparent, bordure et texte encre ; survol fond encre, texte jaune. Valable sur jaune, papier et blanc.
- Pas de bouton sur les sections encre.

**Liens** : couleur héritée, soulignés (1 px, décalage 4 px) ; survol : 2 px. Navigation non soulignée au repos, soulignée au survol et en page courante (`aria-current="page"`, 2 px). Liens externes suivis de « ↗ » `aria-hidden`.

**Pastilles** (méta de projet, étapes, statut) : fond jaune, texte encre 15 ou 14 px / 600, rayon 4, rembourrage 3 × 10. Uniquement sur papier ou blanc. La disponibilité du hero est la pastille inverse (fond encre, texte jaune), posée sur le jaune.

**Ligne à filets** : filet haut `--border`, filet bas sur le dernier élément, rembourrage vertical 26 à 30 px. Sert aux automatisations, services, stack, articles, expériences, certifications.

**Capture produit** : `<figure>` ; plaque `--color-brand-pale`, rembourrage 24 (bureau) / 16 (mobile), rayon 6 ; image bordée d'encre 2 px, rayon 4 ; légende 14 px `--color-text-2` « [source], capturée le [date] ». Dimensions ou `aspect-ratio` toujours fixées.

**Focus** : `outline: 3px solid var(--color-focus); outline-offset: 3px`, jamais retiré.

**Motion** : **aucune animation**. Seules transitions : couleur, fond, bordure, soulignement, 150 ms `ease-out`, coupées par `prefers-reduced-motion: reduce`. Pas de `transform` animé, pas d'apparition au défilement, `scroll-behavior: auto`, menu mobile instantané.

---

## 5. Composants globaux

**En-tête** (dans la bande jaune, non collant, 76 px bureau / 64 px mobile) : logo (section 7), navigation Projets, CV, Blog (15 px, encre ; **Contact retiré le 2026-12-06**, remplacé par la popup ci-dessous), sélecteur FR / EN à droite (14 px, langue courante 600 soulignée 2 px, `lang` sur chaque lien, groupe `aria-label` « Langue du site »). Sous 960 px : sélecteur FR / EN puis bouton « Menu » secondaire de 44 px ; panneau en « disclosure » (`aria-expanded`, Échap, clic extérieur, retour du focus), fond blanc, bordure encre 2 px, rayon 6, lignes de 44 px, **sans ombre ni animation**. Lien d'évitement « Aller au contenu » visible au focus (fond encre, texte jaune). L'en-tête affiche **« Jack0237 »** seul ; le nom complet est le H1.

**Pied de page** (fond encre, texte `#B8B2A3` 15 px, rembourrage 72 / 36, focus jaune) :
```
| [J] Jack0237                 Pages         Profils                    CV                    |
| Dev full-stack &             Projets       GitHub ↗                   Télécharger mon       |
| automatisation IA            CV ...        LinkedIn ↗, X ↗, e-mail    CV (PDF)              |
|---------------------------------------------- filet #3A362C ---------------------------------|
| Mise à jour : [date]                                                              FR  EN    |
```
Colonnes 2/1/1/1 au bureau ; sous 960 px, logo sur toute la largeur puis deux colonnes. Titres de colonne en Mona 600 15 px papier. Logo sur encre : J jaune, mot papier (section 7).

**Popup de contact** (ajoutée le 2026-12-06, BRIEF « Popup de contact ») :
- **Déclencheurs** : « Me contacter » du hero, bouton des Services, bouton principal « M'écrire » de la section Contact, lien « Contact » du pied de page, liens « Me contacter » des autres pages. Chacun garde un `href` de repli (section `#contact` de l'Accueil) et ouvre la popup quand le JavaScript est là. Un seul composant client, monté une fois par page.
- **Élément** : `<dialog>` natif ouvert par `showModal()` (piège du focus, Échap, `inert` du reste gérés par le navigateur), `aria-labelledby` sur son titre. Focus initial sur le premier champ, retour du focus au déclencheur à la fermeture. Fermeture : bouton « Fermer » (44 px, en haut à droite, icône croix + texte masqué), Échap, clic sur le voile. **Aucune animation** d'ouverture. Défilement de la page bloqué tant qu'elle est ouverte.
- **Boîte** : fond papier, bordure encre 2 px, rayon 6, **sans ombre**, largeur `min(560px, 100% - 32px)`, rembourrage 32 (24 mobile), hauteur max `100dvh - 32px` avec défilement interne. Voile `rgb(22 20 15 / 0.6)`. Bande de titre : h2 Bricolage 700 en `--text-h3`, une phrase en `--text-body` gris.
- **Formulaire** : champs Nom, E-mail, Message (textarea 6 lignes, redimensionnable en hauteur). Libellés visibles au-dessus (Mona 600 15 px encre), jamais de placeholder à la place du libellé. Champs fond blanc, bordure `--color-ink` 2 px, rayon 6, hauteur 48, texte 17 (pas de zoom iOS). Focus = règle globale. Erreur par champ sous le champ, en `--color-danger`, liée par `aria-describedby`, `aria-invalid` posé ; focus sur le premier champ en erreur. Bouton primaire « Envoyer » pleine largeur en mobile, à gauche en bureau ; pendant l'envoi : libellé « Envoi… », bouton `aria-disabled`. Une ligne de confidentialité en `--text-small` gris sous le bouton.
- **Champ piège** anti-spam : hors écran (pas `display:none`), `tabindex="-1"`, `autocomplete="off"`, `aria-hidden`.
- **États** : succès = le formulaire est remplacé par un message (titre + phrase) dans une zone `role="status"` qui reçoit le focus, bouton « Fermer ». Échec (réseau, envoi indisponible, trop de demandes) = message `role="alert"` au-dessus du bouton, avec l'adresse e-mail en lien `mailto:` comme repli ; les champs gardent leur contenu.
- La section « Parlons-en » de l'Accueil garde sa disposition (6.6), seul son bouton principal ouvre la popup.

---

## 6. Accueil, section par section

Ordre du DOM = ordre de lecture. FR à `/`, EN à `/en`, mêmes gabarits. Textes : `docs/CONTENT.md` (V3), inchangés.

**Wireframe bureau (1440 px)** :
```
+==================================== BANDE JAUNE pleine largeur ===================================+
| [J] Jack0237   Projets  CV  Blog  Contact                                              FR  EN    |  76
| [Disponible en CDI et en freelance]   pastille encre / texte jaune                                |  56
| Wilfried NGUEGUIM                      display 72, une ligne                                      |
| Dev full-stack & automatisation IA     23 / 600                                                   |
| Je développe des applis web...         lead 19, 36 em max         (moitié droite vide : voulu)    |
| [ Voir mes projets ] [ Me contacter ]  primaire, secondaire                                       |
| GitHub ↗  LinkedIn ↗  X ↗  e-mail      15, soulignés                                              |  64
| Projets (h2 48)                                                           Tous les projets        |  28
|   +-------------------------------------------------------------------------------------------+   |
+===|=== fin du jaune : la carte déborde de 120 px sur le papier ================================|===+
|   | [SaaS, en production]        |  +-------------------- plaque jaune pâle ----------------+ |   |
|   | Relanceo (44)                |  |  capture relanceo.cloud 16:10, bordure encre 2 px    | |   |
|   | sous-titre (lead)            |  +-------------------------------------------------------+ |   |
|   | Le problème / Ce que ça fait |  relanceo.cloud, page d'accueil, capturée le ...          |   |
|   |                              |  Stack [React] [TypeScript] ... / [Voir Relanceo ↗]       |   |
|   +-------------------------------------------------------------------------------------------+   |
|   Automatisations n8n / IA (h3 32) ; 3 lignes 4/8 à filets, étapes en pastilles jaunes            |  papier
|   Services : split 4/8                                                                            |  papier
|##### Stack : split 4/8, fond encre, libellés jaunes ##############################################|  encre
|   Blog : titre + « Tout le blog », lignes d'articles                                              |  papier
|==== Parlons-en : bandeau jaune, titre 56, texte, [M'écrire] [Télécharger mon CV], profils =======|  jaune
|##### pied de page encre ##########################################################################|
```

### 6.1 Bande du haut (en-tête + hero + titre Projets), disposition A
- Fond jaune pleine largeur, du haut de la page jusqu'à 120 px (bureau) / 96 px (mobile) sous le titre « Projets ». Implémentation : un conteneur jaune avec `padding-bottom: var(--overlap)`, la carte en `margin-top: calc(-1 * var(--overlap))` et `position: relative`.
- Hero : rembourrage 56 / 64 (bureau), 32 / 48 (mobile). Disponibilité (pastille encre), H1, métier, phrase de valeur, boutons « Voir mes projets » (primaire, vers `#projets` / `#projects`) et « Me contacter » (secondaire, vers `#contact`), liens de profils avec 10 px de rembourrage vertical (cibles 44 px). Pas de photo ni de visuel : la capture de la carte est l'image du premier écran.
- Titre « Projets » (h2) à gauche, lien « Tous les projets » (16 / 600) à droite, sur le jaune, alignés sur la ligne de base, 28 px au-dessus de la carte.
- Mobile (390) : H1 sur deux lignes (44 px), boutons côte à côte s'ils tiennent, sinon empilés ; le haut de la carte (pastille, nom) arrive vers y = 710.

### 6.2 Projets : carte Relanceo et automatisations, disposition A puis C
- Carte blanche, bordure encre 2 px, rayon 8, rembourrage 44 (bureau) / 24 × 20 (mobile), grille 5/7 écart 56 ; une colonne sous 960 px, **texte d'abord puis capture** (le chevauchement montre la pastille et le nom).
- Contenu : pastille « SaaS, en production », nom (44), sous-titre (lead), intertitres « Le problème », « Ce que ça fait », « Stack » (Mona 600 15), puces carrées encre 8 px, bouton **primaire** « Voir Relanceo en ligne ↗ ».
- Répartition (retouche du 2026-12-05) : colonne gauche = accroche, problème, ce que ça fait ; colonne droite = capture, légende, « Stack » en pastilles `.pill--small` (celles des étapes des automatisations, sans flèches), bouton. Les deux colonnes finissent à hauteur égale à 1440 px (écart mesuré 13 px). Mobile : texte, capture, légende, Stack, bouton.
- Capture : **vraie capture de la page d'accueil de relanceo.cloud** (`public/images/projects/relanceo-accueil-{720,1080,1440}.{avif,webp}`, 16:10) sur la plaque jaune pâle. Sous 960 px : recadrage de l'aperçu du tableau de bord de cette même page (`docs/directions/v2-couleur/assets/relanceo-apercu-tableau.webp`, 480 × 310, à décliner en 2x, asset n° 2), plus lisible à 350 px et **sans les mentions « gratuit »** que porte le recadrage `relanceo-accueil-mobile-*` actuel. `<picture>` avec `media="(max-width: 959px)"` ; un seul `alt` qui décrit les deux.
- Automatisations (88 px sous la carte, 56 en mobile) : h3 « Automatisations n8n / IA », trois lignes à filets 4/8 : à gauche le nom (Bricolage 24) et la stack (15, gris) ; à droite la description, la note éventuelle (15, gris) et les étapes en **pastilles jaunes** reliées par la flèche SVG existante (`steps__arrow`, encre), placée **après** chaque pastille sauf la dernière pour qu'aucune ligne repliée ne commence par une flèche.

### 6.3 Services, disposition C
Papier, sans rembourrage haut (la section suit les Projets). Split 4/8 : h2, intro grise, bouton **secondaire** « Discuter d'une mission » (vers `#contact`) ; à droite trois lignes à filets : titre Bricolage 26, texte 17, stack 15 grise. Mobile : titre, intro, bouton, puis les lignes.

### 6.4 Stack, disposition C
**Seule section encre de la page.** Split 4/8 : h2 papier, intro `#B8B2A3` ; `<dl>` à filets `#3A362C`, grille 1/2 : libellé Mona 600 jaune, outils papier 17. Mobile : libellé au-dessus des outils. Pas de logos.

### 6.5 Blog, disposition C
Papier. En-tête : h2 « Blog » à gauche, « Tout le blog » à droite. Lignes à filets : titre de l'article en lien (Mona 600 22 / 19 mobile, encre, **soulignement jaune 4 px** comme C, soulignement encre au survol), date à droite (`<time>`, 15, gris, `tabular-nums`), sous le titre en mobile ; « en anglais » en texte si la langue diffère. Pas d'image. **Vide et erreur de l'API** : une seule ligne à filets « Aucun article à afficher pour le moment. » (gris, sans guillemets ni italique) ; le lien « Tout le blog » de l'en-tête suffit. La maquette montre cet état.

### 6.6 Parlons-en (`id="contact"`), disposition C
Bandeau jaune pleine largeur. Titre « Parlons-en » (h2 dans le DOM, taille `--text-h1`), texte lead 38 em, boutons « M'écrire » (primaire, ouvre la popup de contact de la section 5, repli `mailto:` sans JavaScript) et « Télécharger mon CV ↓ » (secondaire, `/CV-Wilfried-NGUEGUIM.pdf`), liens de profils avec l'adresse e-mail en clair. Pas de téléphone, pas de formulaire dans la section (il est dans la popup). Le lien « Contact » du pied de page ouvre la popup ; sans JavaScript, il mène à cette ancre.

### 6.7 États

| Bloc | Chargement | Vide | Erreur |
|---|---|---|---|
| Hero, Projets, Services, Stack, Contact | rendu serveur, aucun | sans objet | sans objet |
| Capture | plaque jaune pâle au bon ratio, pas de squelette animé | sans objet | la plaque garde son ratio, l'`alt` et la légende restent |
| Blog (`getLatestPosts(3)`, ISR) | rendu serveur, aucun | ligne « Aucun article à afficher pour le moment. » | même ligne (formulée pour rester vraie) |

---

## 7. Logo et favicon

**Remplace la touche de clavier (décision du 2026-12-07, concept B « Bloc »).** Kit complet, guide et sources : `docs/directions/logo/kit/` (`GUIDE.md`, `guide.png`, `kit.png`). Recherche et concepts : `docs/directions/logo/BRIEF-LOGO.md`.

**Logo** : mot-symbole « Jack0237 ». Le J est un bloc géométrique (un carré à un seul coin arrondi) qui tient lieu de première lettre ; le reste est en contours de Bricolage Grotesque 700, avec un 0 plus étroit (même famille, largeur 82) pour qu'il ne se lise pas O. Il n'y a **plus de symbole devant le mot** : le symbole seul ne sert qu'aux icônes et aux avatars.

**Implémentation (`Logo.tsx`)** :
- **SVG inline**, copié de `kit/logo/jack0237-logo-site.svg` : `viewBox="0 -715 4603 729"`, deux chemins `.logo__j` et `.logo__mot` en `fill="currentColor"`. Pas de fichier externe : la couleur se règle en CSS, aucune requête, net à toute taille. Ne pas retaper le nom en police : le J et le 0 n'existent pas dans le fichier de police.
- **Nom accessible** : le `<svg>` porte `aria-hidden="true" focusable="false"` ; le lien contient un texte masqué visuellement « Jack0237, retour à l'accueil » (EN : « Jack0237, back to home »). Le nom accessible reste donc celui d'aujourd'hui.
- **En-tête** (bande jaune) : hauteur **22 px** (largeur 139 px, hauteur de capitale 20 px), couleur `--color-ink`. Le lien garde `min-height: var(--target-min)` et centre le SVG. Au survol : filet de 2 px encre sous le logo (comme la navigation), pas de changement de couleur.
- **Pied de page** (encre) : même hauteur 22 px ; `.logo__j` en `--color-brand` (J jaune), `.logo__mot` en `--color-text-on-ink` (papier). Le J jaune reprend l'image du favicon (J jaune sur encre) et garde le seul accent de la marque ; le mot papier garde le contraste de lecture (16,9:1). Les fichiers « amincis » du kit (irradiation) servent aux grandes tailles et à l'impression ; à 22 px la différence (0,1 px) est invisible, le même SVG inline suffit.
- **Sous 360 px** : le mot **reste visible** ; hauteur **18 px** (114 px de large, capitale 16 px, au-dessus du minimum de 14 px). La règle actuelle qui masque `.brand__word` sous 360 px est supprimée. À vérifier à 320 px : si logo, FR / EN et « Menu » ne tiennent toujours pas, remplacer le mot par le symbole seul (`kit/logo/jack0237-symbole.svg`, 24 px), sans changer le nom accessible.
- **Tokens** : supprimer `--logo-size`, `--logo-face-inset`, `--logo-face-radius`, `--text-logo-key`, `--text-logo` ; ajouter `--logo-height: 22px` (18 px sous 360 px). `--logo-gap` devient inutile. `--color-brand-deep` et `--color-ink-2` perdent leur rôle dans le logo, mais gardent leurs autres usages.
- **Zone de protection** : un espace égal à la hauteur de l'ergot du J (0,36 × hauteur du logo, soit 8 px à 22 px) autour du logo. **Taille minimale** : 14 px de haut.

**Favicon et icônes** : copier tels quels les fichiers de `kit/web/` dans `public/` (mêmes noms, même `metadata.ts`) :
- `icon.svg` et `favicon.ico` (16, 32, 48), `icon-32.png` : tuile encre `#16140F`, J **jaune**. Les 16 et 32 px sont des **coupes dédiées** dessinées sur la grille de pixels. Pas de tuile jaune à lettre encre : on confondrait avec le logo JavaScript.
- `apple-touch-icon.png` (180) : carré encre plein, J jaune (iOS arrondit lui-même).
- `icon-192.png`, `icon-512.png` : tuile encre arrondie, J jaune.
- `icon-512-maskable.png` : fond encre plein, J jaune dans la zone sûre de 80 %.
- `src/app/manifest.ts` **inchangé** : `theme_color: "#FFD43B"` (la barre du navigateur mobile prolonge la bande jaune), `background_color: "#F7F5EE"` ; `themeColor` de `metadata.ts` : `#FFD43B`.

**Avatars** (GitHub, X, LinkedIn) : `kit/social/avatar-400.png` (fond jaune, J encre, recadrage rond sûr) ; variante `avatar-encre-400.png`.

**Image OG** : la skill de logo ne la produit pas ; à refaire par `frontend-developer` ou `visual-asset-curator` selon la section 9 (asset n° 4). Les fichiers actuels `public/og/og-home-*.png` sont dans l'ancienne charte cobalt et montrent « Créer un compte gratuit » et « 100 % gratuit » sur la capture Relanceo.

## 8. Pages suivantes, même esprit

Règle commune : **chaque page commence par la bande jaune** (en-tête + H1 de page + une phrase, rembourrage 48 / 64 bureau, 32 / 48 mobile), contenu sur papier, pied de page encre. Pas de bandeau Contact jaune ailleurs que sur l'Accueil (un lien « Me contacter » suffit) ; au plus une section encre par page.

- **Projets** (lot 2) : bande jaune « Projets » + intro ; la carte Relanceo **chevauche la bande comme sur l'Accueil** (même composant `RelanceoCard`, même `--overlap`) ; « Automatisations n8n / IA » en lignes 4/8 plus détaillées (Ad Studio ajouté **sans nom de client**) ; « Autres projets » en lignes à filets (titre Bricolage 24, statut en pastille jaune, catégorie et tags en texte 15 gris, lien « Voir ↗ »). Capture seulement si c'est une vraie capture, sur plaque jaune pâle. Pas de filtres sous dix projets. Vide : « Aucun autre projet publié pour le moment. » ; erreur : « La liste des projets n'a pas pu être chargée. Réessayez plus tard. » avec un lien GitHub.
- **Titres des pages suivantes** : sous le H1 de page, les intertitres de section sont des `h2` affichés en `text-h3` (32 / 26), comme « Automatisations » sur l'Accueil ; un composant de l'Accueil promu en `h2` (nom Relanceo) garde sa taille visuelle, seul le niveau change.
- **CV + Certifications** (lot 3) : bande jaune avec H1 « CV », phrase, bouton **primaire** « Télécharger mon CV (PDF) » ; contenu en colonne de 680 px : bio, Expérience (lignes à filets : poste et entreprise à gauche, dates à droite en `tabular-nums`), Compétences en `<dl>` comme la Stack mais sur papier (libellé Mona 600 encre), Certifications (`id="certifications"` ; titre, organisme, date, « en cours » en pastille jaune). Lien « Mon activité sur GitHub ↗ » à la place du calendrier. Pas de niveaux.
- **Blog** (lot 4) : bande jaune « Blog » + phrase ; liste à filets identique à l'Accueil, tous les articles, sans image, sans pagination sous 30 articles. Vide : « Aucun article publié pour le moment. »
- **Article** : bande jaune courte : lien « ← Tout le blog », H1 de l'article en `--text-h2` (48 / 36, les titres sont longs), méta (date, durée, « en anglais ») ; corps sur papier, colonne de 680 px, 17 / 1,7 ; h2 internes Bricolage 28, h3 Bricolage 22 ; liens encre soulignés 1 px (pas de jaune dans le texte courant) ; code en pile mono système 15 px, fond blanc, `--border`, rayon 6, défilement horizontal ; citations : filet gauche 4 px **jaune** + texte droit encre ; couverture seulement si vraie image, bordure encre 2 px. `lang` posé sur `<article>`. Article inexistant : 404 réelle.
- **404** : bande jaune haute (rembourrage 96 / 64) : H1 « Page introuvable », une phrase, bouton primaire « Retour à l'accueil » ; pied de page normal. Les 404 (de groupe et globale) n'ont aujourd'hui ni en-tête ni pied de page : en les ajoutant (lot 5), monter aussi `LogoSprite` (le logo est un `<use href="#logo-jack0237">`, vide sans le sprite).
- **Admin** (`noindex`) : tokens appliqués, fond papier, en-tête jaune simple ; chargement « Chargement… » en texte ; erreur en `--color-danger` avec bouton « Réessayer » ; succès en texte encre.

---

## 9. Assets (`visual-asset-curator`)

Règles inchangées : captures réelles, aucune donnée ou marque de client visible, licences et provenance dans `docs/ASSETS.md`, AVIF avec repli WebP, légende (source et date) avec chaque capture.

| # | Asset | Spécification |
|---|---|---|
| 1 | Capture Relanceo bureau | existante (`public/images/projects/relanceo-accueil-*`, 16:10), inchangée |
| 2 | Recadrage mobile Relanceo | aperçu du tableau de bord de la page d'accueil, source 2x (960 × 620), livré en 480 et 960 px ; remplace `relanceo-accueil-mobile-*` (qui met « Créer un compte gratuit » et « 100 % gratuit » au premier plan) |
| 3 | Favicon et icônes | section 7 ; fichiers prêts dans `docs/directions/logo/kit/web/` |
| 4 | Image OG FR et EN, 1200 × 630, ≤ 200 Ko | fond jaune `#FFD43B` ; à gauche le logo encre (`kit/logo/jack0237-logo.svg`, 44 px de haut), « Wilfried NGUEGUIM » Bricolage 700 64 px encre, « Dev full-stack & automatisation IA » Mona 600 30 px encre, « jack0237.com » Mona 600 26 px encre ; à droite la capture n° 1 sur plaque jaune pâle, bordure encre 2 px ; marges ≥ 64 px ; remplace `public/og/og-home-*.png` |
| 5 | Workflows n8n (si validé) | thème clair, secrets et clients masqués, 16:10 |

---

## 10. Ce que le développeur change dans le code existant (lot 1 bis)

Le lot 1 a implémenté « Produit clair ». La structure des composants reste ; ce qui change :

| Fichier | Changement |
|---|---|
| `src/app/tokens.css` | palette 2.1 (cobalt et gris retirés), échelle 2.2 (nouveaux `--text-*`, `--font-title`), `--space-12`, rayons, `--border-ink`, ombres supprimées, `--overlap`, `--color-focus` ; marges de la section 3 |
| `src/fonts/` | ajouter `bricolage-grotesque-700-latin.woff2` et `OFL-bricolage-grotesque.txt` |
| `src/site/fonts.ts` | deuxième `localFont` (`--font-bricolage`, poids 700, `display: swap`, `preload: true`, `adjustFontFallback: "Arial"`) ; `fontVariables` exporte les deux |
| `src/app/globals.css` | `body` papier ; titres en `--font-title` 700 ; boutons primaire et secondaire ; liens ; focus via `--color-focus` ; `.section--ink` (fond encre, textes et filets « on-ink », focus jaune) ; `.band` jaune réutilisable par toutes les pages |
| `src/app/home.css` | bande du haut + chevauchement ; carte bordée d'encre sans ombre ; plaque jaune pâle ; pastilles ; Stack en `.section--ink` ; Contact en bandeau jaune ; soulignement jaune du Blog ; bascule à 960 |
| `Header.tsx`, `MobileMenu.tsx`, nouveau `Logo.tsx` | logo (section 7, mot-symbole « Bloc » depuis le 2026-12-07) ; en-tête rendu dans la bande jaune (`HomePage.tsx` regroupe `Header`, `Hero` et le titre de `ProjectsSection` dans un même conteneur) ; panneau du menu sans ombre, bordure encre |
| `Footer.tsx` | fond encre, logo variante jaune, focus jaune |
| `Hero.tsx`, `ProjectsSection.tsx` | disponibilité en pastille encre ; titre « Projets » déplacé dans la bande, `aria-labelledby` conservé |
| `RelanceoCard.tsx` | bouton primaire ; pastille méta ; plaque ; source mobile = asset n° 2 ; texte avant la capture en mobile (retirer `order: -1` de `.relanceo__capture`) |
| `Automations.tsx` | étapes en pastilles, flèche SVG après chaque pastille sauf la dernière |
| `ServicesSection.tsx`, `StackSection.tsx`, `BlogSection.tsx`, `ContactSection.tsx` | classes de section (papier / encre / jaune), tailles de titre, bouton secondaire des Services, état vide du Blog sans lien en double |
| `src/app/manifest.ts`, `src/site/metadata.ts`, `public/icon*`, `favicon.ico`, `apple-touch-icon.png` | section 7 |
| `src/components/legacy.css`, `LegacyShell.tsx` | doivent continuer à fonctionner sous le nouvel en-tête et le nouveau pied de page jusqu'à leur lot |

Fin de lot : rendus 1440, 960, 600 et 390 px dans `docs/screenshots/v2/`, aucun débordement, contrôle axe sans violation, contrastes des survols et des focus vérifiés (y compris sur encre), `grep -rnP '\x{2014}' src` vide, `npm run build` réussi, poids de la police Bricolage mesuré (≤ 40 Ko). Rapport en trois colonnes : vérifié dans le navigateur / par outil / non vérifié.

---

## 11. Suivi de la refonte

| Page | Statut | Date | Notes |
|---|---|---|---|
| Charte (tokens, typo, grille) | Fusion A + C validée, `DESIGN.md` réécrit | 2026-12-05 | maquette `d-final.html` |
| Accueil | **Validé par l'utilisateur** (lot 1 bis, Jaune signal) | 2026-12-05 | |
| Projets | **Validé par l'utilisateur** (lot 2) | 2026-12-05 | contenu dans le code |
| CV + Certifications | **Validé par l'utilisateur** (lot 3) ; PDF FR et EN générés depuis la page (`scripts/cv-pdf.mjs`, feuille d'impression dans `resume.css`) | 2026-12-05 | sans bio ; Formation (h2) entre Expérience et Compétences ; pas de section Certifications (`/certifications` redirige vers `/resume`) ; contenu dans le code ; bouton PDF de la langue de la page (PDF EN à générer) ; captures `docs/screenshots/v2/cv-*` |
| Blog et article | **Validé par l'utilisateur le 2026-12-06 (lot 4)** ; sortis de `LegacyShell` (`src/site/blog/`) | 2026-12-05 | articles lus dans l'API (vide : état vide) ; article sans `lang` = français ; tags et eyebrow masqués ; corps Markdown sans HTML brut ; couverture seulement si URL https ; captures `docs/screenshots/v2/blog-*` (`-demo` = faux articles d'une API locale) |
| Contact | Section de l'Accueil, pas de page ; popup avec formulaire depuis le 2026-12-06 (section 5) | 2026-12-06 | `/contact` redirige vers `/#contact` si l'URL existe |
| Popup de contact | **Validée par l'utilisateur le 2026-12-07** (Contact retiré de l'en-tête et du menu mobile) | 2026-12-06 | `<dialog>` monté par le pied de page (`src/site/contact/`), déclencheurs `a[data-contact]` avec repli `#contact` ou `mailto:` ; route `/api/contact` (Resend, `RESEND_API_KEY` à poser dans Vercel, voir `.env.example`) ; captures `docs/screenshots/v2/contact-*` |
| Logo et favicon | **Intégré le 2026-12-07, à valider** (`frontend-developer`) : logo SVG inline, icônes du kit dans `public/`, images OG refaites | 2026-12-07 | chemins écrits une fois par page (`LogoSprite`, `<use>`) ; sous 340 px l'en-tête montre le symbole seul (le mot à 18 px déborde de 14 px à 320) ; OG : source `docs/directions/og/` (`og-home.html`, `render.mjs`), capture n° 1 recadrée sans la navigation ni « 100 % gratuit », le bouton « Créer un compte gratuit » reste visible (question 12.1) ; captures `docs/screenshots/v2/logo-*` |
| 404, admin | **Intégrés le 2026-12-08 (lot 5), à valider** (`frontend-developer`) | 2026-12-08 | 404 : en-tête, bande jaune haute (96 / 64 au bureau, 64 / 48 en mobile, étirée jusqu'au pied de page), H1, phrase, bouton primaire, pied de page et popup de contact ; 404 de groupe (`/blog/zzz`) dans la seule langue du groupe ; 404 globale (`/zzz`, `/projects/zzz`, `/en/zzz`) en français puis bloc anglais (h2, phrase, bouton secondaire vers `/en`), `noindex, follow`, statut 404. Admin : en-tête jaune simple (logo + H1 « Administration »), contenu hérité inchangé (Bootstrap, `legacy.css`, fond sombre) ; « Chargement… » ; tokens, fond papier et états de DESIGN 8 restent à faire. Captures `docs/screenshots/v2/lot5-*` |

Décisions toujours valables : aucune animation ; en-tête « Jack0237 » seul ; FR à `/`, EN à `/en` ; contact en section de l'Accueil plus popup à formulaire (2026-12-06, section 5) ; téléphone seulement sur le CV ; Stack en texte ; calendrier GitHub remplacé par un lien ; mise en production quand toutes les pages sont refaites.

## 12. Questions ouvertes

1. **Capture bureau de Relanceo** : elle montre, en petit, « Compte gratuit », « Créer un compte gratuit » et « 100 % gratuit » (textes du site Relanceo lui-même). La règle « sans mention de gratuité » vaut-elle aussi pour l'image ? Si oui : capture du tableau de bord avec un compte de démonstration, ou recadrage qui écarte ces zones.
2. ~~**Favicon**~~ : tranché le 2026-12-07, J-bloc jaune sur tuile encre (section 7).
3. Toujours ouvertes : captures réelles des workflows n8n à la place des pastilles d'étapes ; titres d'articles générés en capitales et en anglais (à corriger dans le workflow n8n).
