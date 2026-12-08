# Brief logo : Jack0237 (refonte du logo, 2026-12-07)

Document de travail de `design-director`. Méthode : skill `logo-design` (copie dans `kibleo/.claude/skills/logo-design/`), mode **Redesign** puis phases 1 à 6. Arrêt au checkpoint de la phase 6 : rien n'est intégré dans `src/` ni `public/`, le kit (phase 7) attend le choix de l'utilisateur.

Planches : `concepts.png` (charte, contextes réels, avec le logo actuel en première ligne) et `concepts-gris.png` (noir et blanc, format standard de la skill).

## 1. Design brief

**Résumé** : marque personnelle de Wilfried NGUEGUIM, alias Jack0237, développeur full-stack (écosystème JS) qui fait aussi de l'automatisation n8n et IA. Il livre des produits en production (Relanceo, Kibleo) et cherche des postes en CDI et des missions freelance.
**Nom exact** : `Jack0237`, J capitale, le reste en minuscules, chiffres collés. Pas de tagline dans le logo.
**Public** : recruteurs et équipes tech, clients freelance, pairs développeurs. Ils voient la marque dans l'en-tête du site (bande jaune), en favicon, en avatar GitHub, X et LinkedIn, sur l'image OG et sur le CV.
**Adjectifs** (repris de DESIGN §1.2) : affirmé, franc, factuel, lisible, immobile. **À éviter** : gadget, « fait par IA », geek à clichés, corporate froid.
**Promesse** : un développeur sérieux qui construit et livre ; la preuve passe par les projets, pas par l'effet.
**Paysage** : voir §3. Territoire libre : une lettre construite, sans signe de code, qui tient de la signalisation (aplat, carré, coupe nette) plutôt que de l'écran.
**Hypothèse de type** : combinaison symbole + nom (décision de l'utilisateur : symbole construit sur le J, puis le nom). Trois façons de la construire : lettre-symbole en tuile, mot-symbole géométrique, pictogramme-lettre.
**Doit marcher sur** : en-tête dans la bande jaune (environ 36 px de haut), pied de page encre, favicon 16 et 32 px, icônes 180, 192 et 512 px, avatar rond, image OG, CV PDF, une couleur.
**Contraintes** : couleurs Jaune signal (`#FFD43B`, encre `#16140F`, papier `#F7F5EE`, au besoin `#3A362C` et `#E8BC1E`). Typo du site : Bricolage Grotesque 700 (titres, mot du logo), Mona Sans (texte). Lettres en chemins, aucun `<text>`. Aucune ressemblance avec Relanceo, Kibleo, PGS ou une marque connue. Pas de dégradé, néon, effet ; pas de `</>`, accolades ni curseur.
**Critères de réussite** : le J se reconnaît à 16 px ; le symbole et le mot sont du même niveau de finition que Relanceo, Kibleo et PGS ; le lockup se lit « Jack0237 » sans hésitation ; une seule couleur suffit.
**Décideur** : l'utilisateur (Jack0237).
**Hypothèses faites** : « 0237 » renvoie à l'indicatif du Cameroun (+237) ; on ne le met pas en scène (le nom le porte déjà). Le mot reste en Bricolage 700 pour garder le lien avec le site ; la personnalisation porte sur le symbole.

## 2. Diagnostic du logo actuel (DESIGN §7)

Touche de clavier vue de dessus : carré encre rayon 8, face `#3A362C`, « J » Bricolage jaune, puis « Jack0237 ».

| Critère | Note /5 | Constat |
|---|---|---|
| Idée | 2 | Touche de clavier = « je tape du code » : idée de catégorie, proche du cliché développeur. |
| Simplicité | 2 | Deux tons et une face en relief ; DESIGN §7 prévoit déjà un autre dessin pour le favicon, parce que la face ne passe pas à 16 px. |
| Distinction | 2 | Un J de police non modifié dans une tuile : n'importe qui peut le taper. |
| Mémorisation | 2 | Rien qu'on retienne le lendemain, à part la couleur. |
| Ton | 3 | La couleur est juste ; l'effet de relief contredit « franc, à plat ». |
| Finition | 3 | Propre, mais rien n'est dessiné. |
| Déclinaisons | 2 | Deux dessins (touche, favicon) ; pas de version ronde ni une couleur pensée. |

**Ce qui reste (capital de marque)** : le jaune et l'encre, le J comme initiale, la tuile encre au J jaune que le favicon montre déjà, le mot en Bricolage 700.
**Ce qui part** : la touche (relief, face, deux tons), le J de police tel quel.
**Stratégie** : évolution pour A (tuile gardée), changement plus franc pour B et C.

## 3. Recherche et clichés

`search_library.py --industry developer-tools --summary` (295 logos) : abstraits 25 %, pictogrammes 22 %, combinaisons 22 %, lettres 11 %. Bleu ou multicolore dans près de la moitié des cas, **jaune 3 %**. Le conteneur (tuile, cercle) est la technique la plus courante (34 %). Le jaune est donc rare dans la catégorie, donc à nous ; la tuile est banale, et ne distingue que par ce qu'elle contient.

Marques à J ou proches regardées pour ne pas les recréer : JavaScript (carré jaune, « JS » noir en bas à droite), Jest, Jira, jQuery, JetBrains, Webhooks (trois nœuds en crochet). Pochoirs dans la librairie : StencilJS, YAML, IFTTT.

**Conséquence directe** : une tuile **jaune** avec une lettre **noire** rappelle le logo JavaScript. Les favicons et icônes des concepts sont donc **encre avec la lettre jaune** ; le jaune plein n'est utilisé qu'en avatar **rond**.

Clichés du « développeur » (hors limites) : chevrons `</>`, accolades, `>_` et curseur, touches de clavier (l'actuel), binaire, branche git, hexagone, glitch, dégradé violet-cyan, monospace, zéro barré.

## 4. Word map

```
J / Jack        → crochet, hampe, panse, point du j, majuscule et minuscule, initiale, signature
Full-stack      → couches, bloc, fondation, du bas jusqu'en haut
Automatisation  → déclencheur, webhook, crochet, tuyau, coude, flux, relais
Jaune signal    → panneau, signalisation, chantier, pochoir, plaque, aplat, coupe nette
Livrer          → expédier, soulever, grue, caisse, mise en production
Franc / affirmé → plein, carré, à plat, une seule coupe
Contraires      → gadget, code à l'écran, effet : on garde la construction, on retire le décor
```

Croisements retenus :
- **J × point du j × coupe nette** : une coupe transforme la capitale en minuscule ; le point devient un carré de signalisation.
- **J × bloc × panneau** : la lettre occupe tout le carré ; une seule entaille la dessine.
- **J × crochet × webhook / grue** : la lettre est déjà un crochet ; on ajoute l'œillet.

## 5. Longue liste (10 concepts, notés /5)

C = clarté, D = distinction, S = simplicité, P = pertinence, T = tenue en petite taille.

| # | Concept (une phrase) | Type | C | D | S | P | T | Total |
|---|---|---|---|---|---|---|---|---|
| 1 | **Point du j** : une coupe horizontale détache le haut de la hampe, le J capitale est aussi un j minuscule au point carré. | lettre-symbole en tuile | 4 | 4 | 5 | 4 | 5 | **22** |
| 2 | **Bloc** : le J remplit un carré, un seul coin arrondi ; il remplace la première lettre du nom. | mot-symbole / lettre géométrique | 4 | 4 | 5 | 4 | 5 | **22** |
| 3 | **Crochet** : le J devient un crochet de levage (ou de webhook), avec œillet et pointe biseautée. | pictogramme-lettre | 5 | 3 | 4 | 4 | 3 | **19** |
| 4 | Pochoir : J coupé d'un pont de pochoir, comme une lettre peinte sur une caisse. | lettre-symbole | 3 | 3 | 4 | 4 | 3 | 17 |
| 5 | Ruban plié : un ruban de papier plié à 45° dessine le J, deux faces. | lettre en volume | 3 | 3 | 3 | 3 | 2 | 14 |
| 6 | Coude de tuyau : J en tube d'épaisseur constante, le flux d'une automatisation. | lettre monoligne | 3 | 2 | 4 | 4 | 3 | 16 |
| 7 | J en couches : trois barres empilées dessinent le J (full-stack). | modulaire | 2 | 2 | 3 | 4 | 2 | 13 |
| 8 | Plaque : « Jack0237 » dans une plaque constructeur à rivets. | emblème | 3 | 3 | 2 | 3 | 1 | 12 |
| 9 | J et 0 : la panse du J se referme en anneau, le 0 de 0237. | monogramme | 2 | 3 | 3 | 2 | 3 | 13 |
| 10 | Nœuds : deux carrés reliés par un trait en J (déclencheur, action). | abstrait | 3 | 1 | 4 | 4 | 3 | 15 |

**Retenus** : 1, 2 et 3, les trois plus forts et de types différents. Écartés : 4 (le pont ferme à 16 px et la coupe de 1 suffit), 5 (deux tons, comme la touche), 6 et 10 (trop proches des schémas de workflow et du logo de n8n), 7 (lecture « pixels »), 8 (illisible petit), 9 (se lit « Jo »).

## 6. Les trois concepts

Canevas 256, construction géométrique (arcs et droites), noir d'abord. Les mots sont les contours de Bricolage Grotesque 700 (OFL 1.1, usage en logo autorisé), approche -14/1000, extraits avec fontTools depuis `src/fonts/`.

### A · Point du j (lettre-symbole en tuile, évolution) : recommandé
- **Idée** : une seule coupe détache le haut de la hampe ; le J capitale se lit aussi comme un j minuscule, et son point est un carré de signalisation.
- **Construction** : tuile 256 rayon 44 ; hampe 44 de large ; panse en demi-cercle (rayon extérieur 58, intérieur 14) ; ergot gauche de 10 ; coupe de 16 sous un carré de 44 × 44. Hauteur du J 176. Mot : hauteur de capitale = 0,43 × tuile, écart = 0,27 × tuile.
- **Couleurs** : tuile encre, J jaune (en-tête, favicon, icônes) ; tuile jaune, J encre, mot papier (pied de page) ; avatar = disque jaune, J encre sans tuile.
- **Pourquoi** : garde ce que le public connaît déjà (tuile encre au J jaune du favicon), retire le relief, et rend la lettre dessinée, donc impossible à taper.

### B · Bloc (mot-symbole et lettre géométrique)
- **Idée** : le J remplit un carré, seul le coin bas droit est arrondi ; dans le lockup, il **remplace** le J du nom, donc on lit « Jack0237 » d'un seul mot ; seul, il fait le favicon.
- **Construction** : carré 180, hampe et barre 62, ergot 42, rayon bas droit 90, bas gauche 18. Dans le mot : redessiné à la graisse du mot (hampe 45 sur 180), à hauteur de capitale.
- **Pourquoi** : le plus « marque » des trois, le plus fort à 16 px, aucun doublon « J Jack ». **Écart au brief** : ce n'est pas « symbole puis nom » mais « symbole dans le nom » (le symbole existe seul pour favicon et avatar).

### C · Crochet (pictogramme-lettre)
- **Idée** : le J est un crochet de levage : œillet soudé en haut, pointe biseautée à 30°. Ce qui accroche (webhook, déclencheur n8n) et soulève (livrer).
- **Construction** : hampe 42, panse rayon 60, œillet rayon 33 percé à 14, pointe montant de 30 avec biseau à 30° exacts.
- **Pourquoi** : l'idée la plus parlante. **Risque fort** : en sécurité informatique, l'hameçon est le pictogramme du phishing ; un recruteur tech peut faire le lien.

## 7. Journal et tests

### Itérations (fichiers dans `iterations/`)

| Concept | Versions | Ce qui a échoué et ce qui a changé |
|---|---|---|
| A | v1 à v3, a2-v4, a2-v5 | v1-v3 : panse trop grande pour la hampe, le J se lisait trapu. a2 : J plus haut (176), hampe 44, coupe portée à 16 pour rester visible à 32 px (2 px). |
| B | v1 à v4, b2-v5 à v7 | v1 (angles vifs) se lisait « ⅃ » ou L retourné. v2 et v4 (deux coins ronds égaux) : J banal. v3 et b2-v7 (un seul coin rond, gauche vif) : J lisible et propre à la marque ; b2-v5 garde un petit rayon à gauche pour adoucir. |
| C | v1 à v3, c2-v4, c2-v5 | v1-v3 : œillet séparé = j minuscule, trop proche de A. v2 (œillet soudé) : défaut de jonction (trou mal recouvert). c2-v4 : hampe arrêtée sous le trou de l'œillet, jonction propre. Biseau passé de 27,6° à 30° exacts après l'audit. |
| Lockups | 3 tours | Avec un symbole sans tuile, « J + Jack0237 » se lisait « JJack0237 » (B, C). B passé en mot-symbole ; C : mot agrandi (capitale 0,46 × hauteur du crochet) et écart fixé à 0,24. |

### Tests réellement passés

- **svg_audit** (`tests/svg-audit.txt`) : symboles A 100/100, B 100, C 99 (marges horizontales inégales de 12, voulues : le crochet est décalé vers sa masse) ; tuiles 100 ; lockups 89 à 90, avertissements dus aux pentes dessinées des chiffres de Bricolage (2, 3, 7), pas à une erreur.
- **preview_sheet** (`tests/preview.html`, `tests/preview.png`), regardé : échelle 16 → 256 px, rendu pixel 16/32/48, fonds clair, encre, jaune, photo, motif, une couleur, inversé, flou, miroir, 180°.
  - A : J lisible à 16 px (la coupe se referme, il reste un J, c'est prévu) ; le j minuscule apparaît dès 32 px.
  - B : le plus net à 16 px.
  - C : l'œillet devient un point à 16 px, la lecture « crochet » ne commence qu'à 32 px.
- **Pixel test réel** (`tests/px/`) : tuiles rendues à 16 et 32 px, montrées en loupe dans `concepts.png`.
- **Lectures involontaires** :
  - A à 180° : un « ſ » avec un point. B en miroir : un L ; à 180° : un r ou un coude de tuyau. C à 180° : un « ſ » terminé par un anneau ; et surtout l'**hameçon de phishing**.
  - Rien d'offensant ni de politique.
- **Shelf test** contre JavaScript, Jest, Jira, jQuery, JetBrains, Webhooks et les symboles de Relanceo, Kibleo et PGS : les trois se distinguent. Résultats précis :
  - aucune tuile jaune à lettre noire (le piège JavaScript est évité) ;
  - A partage avec Relanceo le **format** « tuile + signe clair », pas la forme ni la couleur ;
  - Kibleo (carrés + point rouge) et PGS (P à œil) sont loin.
- **Letter test** : « Jack0237 » se lit dans les trois lockups. Le 0 de Bricolage, rond, peut se lire O à grande distance ; à corriger dans le kit (0 un peu plus étroit) si l'utilisateur le juge utile.
- **Contextes** (`concepts.png`) : en-tête jaune à 36 px, pied de page encre, onglets clair et sombre, avatar rond 96, 40 et 24 px, avant/après avec la touche actuelle.

### Non fait (pour le kit ou hors de portée)

- Test auprès de personnes extérieures, recherche d'antériorité de marque (INPI, EUIPO, recherche d'image inversée) : à faire avant usage public, je ne peux pas garantir la disponibilité.
- Version inversée amincie (irradiation), coupe dédiée 16 px, corrections optiques fines (dépassement de la panse), version empilée, image OG, mockups : phase 7.

## 8. Recommandation

**A · Point du j.** C'est le seul qui respecte à la lettre « symbole puis nom ». Il garde le capital déjà visible (tuile encre, J jaune) et retire tout ce qui faisait gadget. Comme Relanceo, il tient dans une tuile, avec un détail qui le rend impossible à taper. Il passe partout : en-tête jaune, pied encre, 16 px, rond.
- Risque A : la tuile + lettre est un format courant ; la coupe est la seule signature et disparaît à 16 px.
- Risque B : s'écarte de « symbole puis nom » ; à 180° il évoque un coude.
- Risque C : lecture « phishing » ; faible à 16 px.

## 9. Fichiers

- Symboles noirs : `a-point-du-j.svg`, `b-bloc.svg`, `c-crochet.svg`.
- Charte : `*-tuile.svg` (encre + jaune), `*-tuile-jaune.svg`, `*-avatar.svg`, `*-lockup.svg` (noir), `*-lockup-bande.svg`, `*-lockup-papier.svg`, `*-lockup-encre.svg`.
- Logo actuel recréé pour l'avant/après : `avant/`.
- Planches : `concepts.png` (+ `concepts.html`), `concepts-gris.png` (+ `.svg`).
- Tests : `tests/`. Itérations : `iterations/`. Scripts de construction : `work/` (Python, fontTools requis pour les contours de police).

## 10. Suite : kit du concept B (2026-12-07)

L'utilisateur a choisi B « Bloc ». Le kit de la phase 7 est dans `kit/` : `kit.png`, `guide.png`, `GUIDE.md`, fichiers web et avatars. Changements par rapport au concept :
- le J du mot est redessiné à la graisse de Bricolage (hampe 144, barre 128), avec une contre-forme concentrique pour que la courbe ne s'amincisse plus ;
- le 0 vient de Bricolage à la largeur 82, pour ne plus se lire O ;
- les contours qui se chevauchaient dans les glyphes sont fusionnés ;
- deux coupes dédiées, sur les grilles de 16 et de 32 pixels ;
- des versions claires amincies pour les fonds encre.

Spécification d'intégration : `docs/DESIGN.md` §7.
