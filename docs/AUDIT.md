# AUDIT.md : QA du lot 1 (refonte 2, socle + Accueil FR/EN)

Date : 2026-12-05. Branche `redesign/v2`, commit `530adee`. Build de production (`npm run build`, `next start` sur le port 4817, arrêté ensuite). Remplace l'audit de septembre (obsolète).

## Verdict : prêt pour le lot 1, aucun bloquant

## Scores Lighthouse mobile (une exécution chacun, headless local)

| Page | Perf | A11y | Bonnes pratiques | SEO | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| `/` | 82 | 100 | 100 | 100 | 1,1 s | 0 | 720 ms |
| `/en` | 79 | 100 | 100 | 100 | 1,0 s | 0 | 940 ms |

## Vérifié (avec preuve)

- axe-core 4.14 (Chrome 157 via puppeteer-core, l'axe CLI échoue : ChromeDriver 154) à 1440 et 390 px sur `/`, `/en` : 0 violation. Pas de débordement horizontal, aucune erreur console, sur 6 pages.
- Clavier : ordre logique (lien d'évitement, logo, nav, FR/EN, CTA, profils), contour de focus 3 px cobalt `rgb(40,70,196)` partout. Menu mobile : `aria-expanded` passe à true au clic, retour à false avec Échap (focus sur le bouton) et au clic extérieur.
- `prefers-reduced-motion` : 0 animation CSS sur la page, de toute façon.
- Anti-« IA » : en-tête non collant, une seule police (Mona), 0 texte en capitales forcées, 0 élément monospace, pas de grille décorative ni de néon. Fidèle aux wireframes de DESIGN.md §5.1 (ordre des sections, carte Relanceo, automatisations en lignes, services, stack en liste de définitions, blog, contact, pied de page).
- Texte : 0 tiret cadratin, 0 « À COMPLÉTER », 0 « Soumyajit » sur `/`, `/en`, `/blog`, `/projects`, `/resume`.
- SEO : title, description, canonical, hreflang (fr, en, x-default), OG (image 1200x630, alt), Twitter card, 2 blocs JSON-LD sur l'accueil, `lang` correct. Un seul H1, hiérarchie H2/H3 propre.
- Capture Relanceo : alt descriptif, 1200x900 déclarée, `fetchPriority=high`, sticky `top: 40px` à 1000 px de large. CLS 0.
- Test des 10 secondes : qui (H1 + métier), quoi (phrase de valeur, Relanceo en ligne), preuve (capture réelle dès le premier défilement, vers y = 700 à 1440 px), contact (CTA, e-mail et profils dans le hero, section contact, pied de page).
- En-tête et pied de page présents et fonctionnels sur `/projects`, `/resume`, `/blog`, `/en/blog` (liens, sélecteur FR/EN vers la page équivalente).

## Non vérifié

- État vide du blog : l'article « test » existe encore, donc seulement le code lu (`BlogSection.tsx`, chaînes `empty` / `emptyLink` présentes en FR et EN), non rendu.
- État d'erreur de l'API : non simulé.
- Lecteur d'écran réel, Safari, Firefox : non testés. Lighthouse : une exécution par page, variance non mesurée.

## Findings

### Bloquant
Aucun.

### À corriger
- **A-01 Performance mobile sous 90** (`/` 82, `/en` 79 ; TBT 720 à 940 ms). Style et mise en page : 1,2 s de thread principal sous throttling ; JS d'environ 580 Ko non compressés (react-dom, runtime Next, 55 Ko inutilisés selon Lighthouse). LCP et CLS sont bons. À confirmer par une seconde mesure en production. Destinataire : `frontend-developer` (CSS non utilisé, ce qui est hydraté alors que la page est statique).
- **A-02 Lien d'article de l'accueil EN** : sur `/en`, l'article « test » pointe vers `/blog/1790582541776` (chemin FR). Le contenu est en français (mention « in French »), donc probablement voulu, mais la navigation bascule l'en-tête en FR. À trancher avec `design-director`, corriger par `frontend-developer` si besoin.

### Amélioration
- **M-01 Cibles de 27 à 28 px de haut** pour « Tous les projets », « Tout le blog » et les titres d'articles (DESIGN.md demande 44 px). Conforme WCAG 2.2 AA (24 px), en deçà de la charte. Rôle : `frontend-developer`.
- **M-02 Hors périmètre, pour les lots suivants** : `/blog` et `/en/blog` ont 1 violation axe `color-contrast` (`.post-meta-line > span:nth-child(2)`) ; les pages héritées gardent les anciens titres (« LOGS », « THE SHOWCASE », « CREDENTIALS & MASTERY », « DOWNLOAD DATA.PDF ») et l'image OG de l'accueil est réutilisée partout.
- **M-03** Le pied de page affiche « Mise à jour : 5 décembre 2026 » : confirmer que la date est calculée et non figée.

## Remise en état
Serveur arrêté (port 4817 libre). Fichiers temporaires uniquement dans le répertoire de travail de session. Seul `docs/AUDIT.md` est modifié, aucun commit.
