# Jack0237 : guide d'usage du logo

Version d'une page : `guide.png`. Planche du kit : `kit.png`. Spécification d'intégration au site : `docs/DESIGN.md` §7.

## 1. Le logo

- **Idée** : le J est un bloc. Un carré à un seul coin arrondi tient lieu de première lettre du nom. Le nom se lit d'un seul mot, « Jack0237 », et le J seul fait le favicon et l'avatar.
- **Lettres** : contours de Bricolage Grotesque 700 (OFL 1.1), réglage optique 14, celui du fichier du site. Le 0 vient de la même famille à la largeur 82 : il fait 446 unités de large au lieu de 567, ses fûts gardent 140 unités, et il ne se lit plus O. Approche du mot -14/1000 ; paires k0 -8 et 02 +4. Les contours qui se chevauchaient dans les glyphes ont été fusionnés (plus de coutures au rendu).
- **J du mot** :
  - carré égal à la hauteur de capitale (660/1000) ;
  - hampe 144, la graisse du J et du k de Bricolage ;
  - barre 128 : l'horizontale est amincie de 11 % pour paraître égale à la hampe ;
  - ergot 144 de large, 260 de haut ;
  - coin extérieur bas droit de rayon 310, contre-forme concentrique (graisse constante dans la courbe), coin bas gauche de rayon 50 ;
  - approche J → a identique à celle du J de Bricolage.
- **Symbole seul** : même construction, en coupe « icône » plus grasse (hampe 0,32 du carré, barre 0,28, ergot +0,23), parce qu'il vit seul et petit.
- **Ce qui ne change jamais** : ne pas mettre le symbole devant le mot (on lirait « JJack0237 »). Ne pas retaper le nom en police : le J et le 0 n'existent pas dans la police.

## 2. Fichiers

| Fichier | Usage |
|---|---|
| `logo/jack0237-logo-site.svg` | **site** : SVG inline, `currentColor`, chemins `.logo__j` et `.logo__mot` |
| `logo/jack0237-logo.svg` | encre `#16140F` : bande jaune, papier, blanc |
| `logo/jack0237-logo-sur-encre.svg` | fond encre : J jaune, mot papier, aminci |
| `logo/jack0237-logo-sur-encre-papier.svg` | fond encre, une couleur papier, aminci |
| `logo/jack0237-logo-noir.svg` / `-blanc.svg` | une couleur noire / blanche (blanche amincie) |
| `logo/jack0237-symbole.svg` (+ `-noir`, `-jaune`, `-blanc`) | symbole seul, canevas 256 |
| `logo/jack0237-tuile.svg` | symbole sur tuile encre (source des icônes 48 à 512) |
| `logo/jack0237-favicon-16.svg`, `-favicon-32.svg` | coupes dédiées, dessinées sur la grille de 16 et de 32 pixels |
| `logo/jack0237-apple-touch.svg`, `-maskable.svg` | sources des icônes iOS et Android |
| `web/` | `favicon.ico` (16 = coupe 16, 32 = coupe 32, 48 = tuile), `icon.svg` (coupe 16), `icon-32.png`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`, `icon-512-maskable.png` |
| `social/avatar-400.png` (+ `avatar-encre-400.png`, SVG) | GitHub, X, LinkedIn : fond plein, J centré, recadrage rond sûr |

**Amincissement (irradiation)** : les versions claires sur fond foncé sont amincies de 4/1000 em de chaque côté pour le mot, et de 1,5/256 pour le symbole. Elles servent aux grandes tailles et à l'impression ; à l'écran sous 40 px, l'écart est inférieur à un pixel.

## 3. Zone de protection

x = hauteur de l'ergot du J, soit 0,36 × la hauteur du logo (8 px pour un logo de 22 px). Aucun texte, bord ou image dans cette marge, sur les quatre côtés. Pour le symbole seul : x = un quart de sa largeur.

## 4. Tailles minimales

| Version | Écran | Impression |
|---|---|---|
| Logo | 14 px de haut (88 px de large) | 20 mm de large |
| Symbole | 24 px ; en dessous, coupes 16 et 32 (`icon.svg`, `favicon.ico`) | 5 mm |

Sur le site : 22 px dans l'en-tête et le pied de page ; 18 px sous 360 px de large ; sous 340 px, l'en-tête montre le symbole seul à 24 px (DESIGN §7).

## 5. Couleurs et fonds

| Nom | HEX | RGB | CMJN (approx., à vérifier sur épreuve) |
|---|---|---|---|
| Jaune signal | `#FFD43B` | 255 212 59 | 0 17 77 0 |
| Encre | `#16140F` | 22 20 15 | 0 9 32 91 |
| Papier | `#F7F5EE` | 247 245 238 | 0 1 4 3 |

Pas de Pantone fixé : à choisir sur un nuancier physique si une impression en ton direct est prévue.

**Paires autorisées** :
- encre sur jaune (12,9:1) ;
- encre sur papier ou blanc (16,9:1) ;
- sur encre : J jaune et mot papier, ou tout papier ;
- noir sur blanc, blanc sur noir pour les impressions en une couleur.

**Interdit** : jaune sur papier ou blanc (1,3:1).

Pourquoi le J jaune sur encre : c'est la même image que le favicon (J jaune sur tuile encre), et le jaune reste le seul accent, comme la bande jaune du site.

## 6. À ne pas faire

- Déformer, étirer, incliner, faire pivoter.
- Mettre du jaune sur fond clair.
- Placer le symbole devant le mot.
- Retaper « Jack0237 » dans la police.
- Faire une tuile jaune à J encre (on la confondrait avec le logo JavaScript).
- Ajouter ombre, dégradé, contour, lueur, animation.
- Enfermer le mot dans un cartouche ou une touche.
- Recolorer hors de la palette.
- Poser le logo sur une photo chargée sans fond plein.

## 7. Tests passés sur le master final

- **svg_audit** (`tests/svg-audit.txt`) :
  - symbole, tuile, coupes 16 et 32, `icon.svg`, avatar : 100/100 ;
  - logo : 90/100. Les avertissements « angle presque droit » viennent du dessin des chiffres 2, 3 et 7 de Bricolage (barres légèrement inclinées par le dessinateur de la police), pas d'une erreur.
- **preview_sheet** (`tests/preview.html`, `tests/preview.png`), regardé :
  - échelle 16 à 256 px, rendu pixel 16, 32 et 48 ;
  - fonds clair, encre, jaune, photo, motif ;
  - une couleur, inversé, flou, miroir, 180°.
- **Rendus pixel** (`tests/px/`) : le master réduit à 16 px est flou, la coupe 16 est nette ; la coupe 32 est nette ; le master suffit à partir de 48 px.
- **Le 0** (`tests/zero-avant.svg`, `tests/zero-apres.svg`) : le 0 de largeur 82 se lit chiffre à côté du k et du 2.
- **Comparaison avec d'autres logos** : JavaScript, Jest, Jira, jQuery, JetBrains, Manjaro, Relanceo, Kibleo, PGS. Aucun ne s'en approche ; la tuile encre à J jaune évite la confusion avec JavaScript.
- **Lectures involontaires** : à 180°, le J ressemble à un coude ou à un « r » ; rien de gênant.

**Non fait** :
- test auprès de personnes extérieures ;
- recherche d'antériorité de marque (INPI, EUIPO, recherche d'image inversée), à faire avant tout dépôt ;
- épreuve d'impression couleur.

## 8. Reconstruire

Scripts dans `work/` (Python 3, `fonttools`, `brotli`, `skia-pathops`). Le 0 vient de la police variable officielle (`google/fonts`, `ofl/bricolagegrotesque/BricolageGrotesque[opsz,wdth,wght].ttf`), instanciée à `wght 700, wdth 82, opsz 14`. Commande : `python3 work/kit_build.py <dossier kit> <police wdth 82>`, puis `kit_board.py` pour les planches.
