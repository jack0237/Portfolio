# Refonte 2, lot 1 bis : trois chartes en couleur (2026-12-05)

Rédigé par `design-director` après le retour de l'utilisateur sur l'Accueil A (« trop fade, presque pas de couleurs, aucune charte »). **Rien n'est choisi** : l'utilisateur tranche, puis `docs/DESIGN.md` sera réécrit. Ni `src/` ni `DESIGN.md` n'ont été touchés.

| Fichier | Contenu |
|---|---|
| `a-cobalt-plein.html`, `b-terre-cuite.html`, `c-jaune-signal.html` | Accueil complète, autonome (polices dans `fonts/`, images dans `assets/`) |
| `*-1440.png`, `*-390.png` | rendu page entière, Chrome via Playwright |
| `assets/relanceo-accueil-1440.webp` | vraie capture de relanceo.cloud (copie de `public/images/projects/`) |
| `assets/relanceo-apercu-tableau.webp` | recadrage de cette même capture (aperçu illustratif du tableau de bord affiché sur la page d'accueil de Relanceo), utilisé par C |
| `fonts/` | Mona Sans (déjà dans `src/fonts/`), Young Serif et Bricolage Grotesque, licence SIL OFL 1.1 jointe |

Contrôles faits sur les six rendus : 0 requête hors `file://`, aucun débordement horizontal (scrollWidth = 1440 et 390), aucun U+2014 dans les HTML, polices réellement chargées (`document.fonts`). Textes : ceux de `docs/CONTENT.md` (V3), sans ajout ; le blog affiche le seul article réel (« test », 28 sept. 2026) comme l'Accueil actuelle.

## 1. Comment les trois références portent leur couleur (mesuré)

Part de la page bureau couverte par la couleur, mesurée sur les captures pleine page (pixels à moins de 18 de distance RVB de la teinte) :

| | Couleur de marque | Où elle est posée | Part |
|---|---|---|---|
| Kibleo (`brand/site/v2/rendus/agencement-2-1440.png`) | encre `#17212B` + framboise `#D6304F` | hero entier, carte « Contactez vous-même », encart « Prospecter dans les règles », bandeau d'appel final ; fond ardoise pâle `#F1F5F9` une section sur deux | encre 26 %, framboise 0,3 % (boutons, rond du logo) |
| PGS (`docs/captures/home-desktop.png`) | nuit `#0B0C2A` + rouge `#E43637` | fond de toute la page, illustrations pleine largeur | nuit 57 %, rouge 0,8 % (boutons, onglet actif) |
| Relanceo (relanceo.cloud, capture du jour) | teal `#0E5C56` sur ivoire `#F7F5F1` | badge du logo, boutons, **une bande pleine largeur** de chiffres sourcés, pastilles teal pâle `#E4F0EE` dans l'aperçu | teal 5 %, teal pâle 3 %, ivoire 71 % |

Conclusion : leur identité ne vient pas de l'accent (toujours sous 1 %), mais d'une **couleur de surface** (20 à 60 % chez Kibleo et PGS) ou d'un **neutre teinté + une bande forte** (Relanceo). L'Accueil A n'avait ni l'un ni l'autre : blanc cassé, gris, cobalt sous 1 %. Les trois chartes ci-dessous posent la couleur en surfaces, entre 30 et 45 % de la page.

## 2. Les trois chartes

Contrastes WCAG calculés (formule de luminance relative) sur chaque paire texte/fond utilisée. Proportions mesurées sur les rendus 1440.

### A, « Cobalt plein » (`a-cobalt-plein.html`)

| Rôle | Hex | Part | Contraste |
|---|---|---|---|
| Marque : hero, en-tête, bandeau contact | Cobalt `#2340B8` | 22 % | blanc dessus 8,4:1 ; sur papier 7,9:1 |
| Surfaces teintées alternées (automatisations, stack, cadre des captures) | Cobalt pâle `#E9EDFB` | 25 % | texte `#4A5070` 6,7:1 |
| Pied de page | Cobalt nuit `#0F1C55` | 7 % | `#C3CBEF` 9,9:1 |
| Action principale seulement (2 boutons, point du monogramme, focus) | Soleil `#FFC83D` | < 1 % | encre `#121633` dessus 11,4:1 |
| Fond, texte | Papier `#FAF8F3`, encre `#121633`, gris `#4A5070` | 41 % | 16,7:1 et 7,4:1 |

- **Logotype** : carré blanc arrondi, « J » cobalt, petit carré soleil en bas à droite (reprend le favicon « J. » choisi en septembre), puis « Jack0237 » en Mona Sans large.
- **Typo** : Mona Sans seule, mais titres en **largeur 125 % graisse 700** (axe `wdth` déjà présent dans `src/fonts/mona-sans-var-latin.woff2`, vérifié au rendu). Aucune nouvelle police : le caractère vient de l'axe de chasse, pas d'une troisième famille.
- **Captures** : la carte Relanceo, blanche, chevauche le bas du cobalt (on la voit dès le premier écran) ; la capture est posée sur un passe-partout cobalt pâle de 22 px.
- **Pourquoi ça a du caractère sans faire IA** : un bleu plein et plat avec un jaune réservé à l'action, c'est le code de la signalétique et des manuels techniques, pas celui des dégradés néon ; tout est aplat, aucune lueur.

### B, « Terre cuite » (`b-terre-cuite.html`)

| Rôle | Hex | Part | Contraste |
|---|---|---|---|
| Marque : carte de visite du hero, carte Relanceo, bandeau contact, monogramme | Terre cuite `#A8401F` | 20 % | blanc 6,1:1 ; sable 5,1:1 ; sur sable 5,1:1 |
| Section services, pied de page | Espresso `#2A1D17` | 21 % | sable 13,5:1 ; titres `#E9A07F` 7,6:1 ; gris `#C9B8A6` 8,5:1 |
| Fond de page | Sable `#F2E8DA` | 40 % | encre espresso 13,5:1 ; brun `#5E4A3D` 6,9:1 |
| Section stack | Sable foncé `#E8DAC5` | 12 % | `#5E4A3D` 6,1:1 |

- **Logotype** : cachet rond terre cuite, « J » en Young Serif couleur sable, « Jack0237 » en Young Serif (chiffres alignés `lining-nums`, sinon le 0 se lit « o »).
- **Typo** : **Young Serif** (romain, une seule graisse) pour les titres, Mona Sans pour le texte. Serif droit et chaud, pas l'italique « de voix » interdite.
- **Captures** : capture sur passe-partout sable de 16 px, posée dans la carte Relanceo pleine terre cuite, comme un tirage encadré.
- **Pourquoi ça a du caractère sans faire IA** : des couleurs de matière (brique, sable, café) qu'aucun portfolio de développeur n'emploie, un serif d'édition en casse normale et des aplats : on pense à un atelier, pas à une interface générée.

### C, « Jaune signal » (`c-jaune-signal.html`)

| Rôle | Hex | Part | Contraste |
|---|---|---|---|
| Marque : moitié gauche du hero, bandeau contact, pastilles d'étapes et de méta, plaque derrière la capture | Jaune `#FFD43B` (pâle `#FFF3C4` pour le cadre de l'aperçu) | 16 % | encre dessus 12,9:1 |
| Moitié droite du hero (capture), stack, pied de page, boutons | Encre `#16140F` | 23 % | jaune dessus 12,9:1 ; papier 16,9:1 ; `#B8B2A3` 8,7:1 |
| Fond, texte secondaire | Papier `#F7F5EE`, gris `#57534A` | 45 % | 16,9:1 et 7,0:1 |

- **Logotype** : touche de clavier vue de dessus (carré encre, face supérieure plus claire, « J » jaune), puis « Jack0237 » en Bricolage Grotesque gras.
- **Typo** : **Bricolage Grotesque Bold** pour les titres (grotesque aux formes irrégulières, casse normale, pas condensée), Mona Sans pour le texte.
- **Captures** : le produit est dans le hero, sur la moitié encre, avec une plaque jaune pleine décalée de 14 px derrière la capture ; la carte Relanceo montre l'aperçu du tableau de bord sur un cadre jaune pâle.
- **Pourquoi ça a du caractère sans faire IA** : contraste maximal jaune/noir, formes plates et décalage net, comme un panneau ou un manuel de chantier ; c'est l'opposé du néon sur fond sombre.

## 3. Recommandation

**A, « Cobalt plein »**, pour trois raisons :
1. Elle garde le choix déjà validé (cobalt, Mona Sans, aucune animation) et corrige exactement le défaut relevé : le cobalt passe de moins de 1 % à 22 % de la page en surfaces, plus 25 % de teinte pâle. L'identité se reconnaît au premier écran (bleu plein, carte blanche, bouton jaune).
2. Aucune nouvelle police ni nouvel actif à faire valider ; le monogramme prolonge le favicon « J. ». C'est le lot le moins coûteux à coder.
3. C'est la plus lisible pour un recruteur pressé : grands aplats calmes, une seule couleur d'action.

Limite assumée : le bleu est la couleur la plus courante dans la tech. Si l'utilisateur veut **la marque la plus mémorable**, prendre **C** (la plus singulière, mais la plus bruyante pour un public RH) ; **B** est la plus chaleureuse et la plus « auteur », mais s'éloigne du registre tech de Kibleo et Relanceo.

## 4. Questions ouvertes

1. Laquelle des trois, ou un mélange (par exemple la structure de A avec la palette de B) ?
2. C met la capture Relanceo dans le hero : accepte-t-on ce petit écart de structure (le produit visible avant le nom des projets) ?
3. Le bloc Blog n'a qu'un article intitulé « test » : à remplacer par de vrais articles ou à masquer tant qu'il n'y en a pas trois.
