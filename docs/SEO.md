# SEO.md : audit et plan SEO du portfolio

Rédigé par `seo-strategist` le 2026-09-25, à partir de `docs/BRIEF.md` et `docs/DESIGN.md` (direction validée, stack **Next.js App Router** validée, bilingue FR/EN, Firebase conservé, workflow n8n du blog intouchable).

Périmètre : audit rapide du site actuel (CRA), plan SEO cible du site Next.js (P0 / P1 / P2), puis spécifications SEO de la page d'Accueil pour `content-writer` et `frontend-developer`.

Conventions :
- Aucun volume de recherche, score ou chiffre n'est inventé. Les volumes réels se mesureront dans Google Search Console après la mise en ligne.
- Tout texte public proposé ici respecte la règle : aucun tiret cadratin entre les mots.
- Sources officielles consultées le 2026-09-25 : Google Search Central (versions localisées / hreflang), documentation Next.js `generateMetadata` (version 16.3 de la doc). Les autres références sont citées en section 8 et restent à revérifier au moment de l'implémentation.

---

## 1. Audit rapide du site actuel (CRA, jack0237.com)

> **Obsolète (2026-12-08)** : historique du site CRA de septembre, remplacé par le site Next.js. Seul A7 (`www` injoignable) reste ouvert (6.1 C9, action P1-4). État actuel : section 6.

Méthode : lecture du code (`public/index.html`, `public/robots.txt`, `public/manifest.json`, `vercel.json`, `src/App.js`, composants) et requêtes `curl` sur la production le 2026-09-25. **Lighthouse non exécuté** (règle de la mission : aucune installation ; `npx lighthouse` aurait installé le paquet). Score « avant » à mesurer par `ux-qa-auditor` avant la bascule, pour comparaison.

### 1.1 Constats

| # | Constat | Preuve | Gravité |
|---|---|---|---|
| A1 | **Métadonnées sociales et Schema héritées du template** : `og:title`, `twitter:title`, `itemprop="name"` valent « S0umyajit \| Portfolio », `og:url` pointe vers `https://soumyajit.vercel.app`, `og:image` vers une image GitHub d'un autre auteur (avec un jeton dans l'URL). Tout partage LinkedIn / X / Slack affiche l'identité d'un tiers. | `public/index.html`, confirmé en prod (`og:url` renvoyé par `curl https://jack0237.com/`) | Critique |
| A2 | **Rendu 100 % client** : le HTML servi fait 2 076 octets, identique sur toutes les URLs, avec `<div id="root">` vide. Aucun H1, aucun texte, aucun lien dans le HTML initial. Les robots sociaux (qui n'exécutent pas le JS) ne voient rien ; Google doit passer par la file de rendu. | `curl` sur `/`, `/blog/123`, `blog.jack0237.com/` : même taille, même `<title>` | Critique |
| A3 | **Un seul `<title>` pour tout le site** (« Jack0237 \| Portfolio ») et **deux balises `description`** contradictoires dont « Web site created using create-react-app ». Aucune métadonnée par page ni par article. | `public/index.html` | Élevée |
| A4 | **Soft 404 généralisés** : toute URL répond 200 (réécriture `/(.*)` vers `index.html`). `https://jack0237.com/sitemap.xml` renvoie la page HTML en 200. Une URL inconnue est ensuite redirigée côté client vers `/` (`<Navigate to="/">`). | `vercel.json`, `src/App.js`, `curl` | Élevée |
| A5 | **Pas de sitemap**, `robots.txt` par défaut de CRA (tout autorisé, pas de ligne `Sitemap:`). | `public/robots.txt` | Moyenne |
| A6 | **Contenu dupliqué entre hôtes** : `blog.jack0237.com/<id>` et `jack0237.com/blog/<id>` servent le même article, sans `canonical`. `blog.jack0237.com/` sert la liste du blog, `jack0237.com/blog` aussi. | `src/App.js` (détection `hostname.startsWith("blog.")`) | Moyenne |
| A7 | **`www.jack0237.com` ne répond pas** (échec de connexion). Un visiteur ou un lien entrant en `www` tombe dans le vide. `http://` redirige bien en 308 vers `https://`. | `curl` | Moyenne |
| A8 | **Plusieurs H1 par page** : l'accueil en contient trois (`Home.js` + deux dans `Home2.js`, dont « FIND ME ON »). Titres de pages en jargon (« LOGS », « CREDENTIALS & MASTERY », « COMMAND CENTER ») sans mot-clé. | `grep "<h1"` dans `src/` | Moyenne |
| A9 | **URLs d'articles à identifiant numérique** (`/blog/<Date.now()>`), sans slug ; pas de date ISO exploitable, date stockée en chaîne (« 26 MAY 2026 »). | `BlogPost.js`, `DESIGN.md` 7.10 | Faible (contrainte n8n) |
| A10 | **Performance pénalisante** : préchargeur imposé de 1,2 s, Google Fonts importées deux fois, police d'icônes Material Symbols, SDK Firebase complet chargé sur l'accueil, particules. Le LCP ne peut pas être bon tant que tout dépend du JS. | `App.js`, `index.html`, `style.css`, `DESIGN.md` | Moyenne |
| A11 | **`lang="en"`** fixe, `manifest.json` par défaut (« Create React App Sample »), `theme-color` noir générique, message `noscript` seulement. | `public/` | Faible |
| A12 | **`/admin` indexable** (aucun `noindex`). | `App.js` | Faible |
| A13 | **Aucune donnée structurée** JSON-LD (ni `Person`, ni `WebSite`, ni `BlogPosting`). | `public/index.html` | Moyenne |

### 1.2 Lecture

Le site actuel est pratiquement invisible sur son propre nom et, pire, s'annonce sous l'identité de l'auteur du template dès qu'on le partage. La migration Next.js règle A2, A3, A4, A5 et A13 par construction, **à condition** de les traiter explicitement (métadonnées par page, `notFound()`, `sitemap.ts`, JSON-LD). A1 peut être corrigé tout de suite dans `public/index.html` (fichier purement SEO) si la bascule Next.js prend plus de quelques semaines : décision à prendre par l'utilisateur (question ouverte Q8).

---

## 2. Plan SEO cible (Next.js App Router)

### 2.1 Stratégie bilingue (URLs, hreflang, langue par défaut)

**Recommandation : français par défaut à la racine, anglais sous `/en`.**

| Page | FR (défaut) | EN |
|---|---|---|
| Accueil | `/` | `/en` |
| Projets | `/projects` | `/en/projects` |
| CV + Certifications | `/resume` | `/en/resume` |
| Blog (liste) | `/blog` | `/en/blog` |
| Article | `/blog/[id]` (URL unique, voir 2.6) | pas de doublon |
| ~~Contact / services~~ | ~~`/contact`~~ | ~~`/en/contact`~~ (**n'existe plus** : popup de contact depuis le 2026-12-06, `/contact` répond 404) |
| Admin | `/admin` (noindex) | aucune |

Pourquoi :
- **Aucune URL existante ne casse** : `/projects`, `/resume`, `/blog`, `/blog/[id]` restent valides telles quelles (le lien `/blog/<id>` renvoyé par le bot Telegram continue de fonctionner).
- Slugs identiques dans les deux langues (anglais, déjà en place) : moins de redirections, routage plus simple. Des slugs traduits (`/projets`) n'apportent qu'un gain marginal pour un portfolio personnel.
- **Pas de redirection automatique selon la langue du navigateur** (Google le déconseille, et `DESIGN.md` section 9 l'interdit déjà). Le sélecteur FR | EN est un lien réel vers l'URL équivalente.

Règles hreflang (Google Search Central, vérifié le 2026-09-25) :
- Chaque page déclare **toutes** ses versions, **y compris elle-même**, et les déclarations sont **réciproques** (sinon Google les ignore).
- Valeurs : `fr`, `en` (langue seule, pas de région : le public n'est pas ciblé par pays), plus `x-default` vers la version FR (`/`).
- Une seule méthode suffit : balises `<link rel="alternate" hreflang>` générées par `alternates.languages` de l'API Metadata de Next.js.
- `<html lang="fr">` ou `lang="en"` selon la route.
- `canonical` de chaque page = sa propre URL dans sa langue (jamais la version FR sur la page EN).

Alternative à arbitrer (Q1) : si la cible prioritaire est le recrutement international, l'anglais peut devenir la langue par défaut (`/` en EN, `/fr` en FR). Cela impose des redirections pour les URLs actuelles et change `x-default`. Je recommande FR par défaut tant que la cible prioritaire est francophone.

### 2.2 Métadonnées par page

> **Mise à jour 2026-12-08** : les titles et descriptions en production sont ceux de `docs/CONTENT.md` (0, 6.1, 7.1, 8.1), révisés selon 6.3 ; le tableau ci-dessous est l'historique de septembre. Les articles sont lus dans l'API `api.jack0237.com`, plus dans Firestore.

Mise en oeuvre : `metadataBase: https://jack0237.com` dans le layout racine, `title.template` = `%s | Jack0237` (sauf Accueil, title absolu), `metadata` statique ou `generateMetadata` par page. Pour les articles (ISR), `generateMetadata` lit Firestore côté serveur (aujourd'hui l'API) ; Next.js détecte les robots « HTML limités » et leur sert les métadonnées dans le `<head>` initial (option `htmlLimitedBots`) : à vérifier en préproduction avec `curl -A "facebookexternalhit"` et `curl -A "LinkedInBot"`.

Longueurs visées : title 50 à 60 caractères, description 140 à 160.

| Page | Title FR (proposition) | Title EN (proposition) | Description |
|---|---|---|---|
| Accueil | section 3.2 | section 3.2 | section 3.2 |
| Projets | `Projets de Wilfried NGUEGUIM, SaaS et automatisations` | `Wilfried NGUEGUIM projects: SaaS and automations` | Relanceo, automatisations n8n / IA, stack (à rédiger par `content-writer`) |
| CV | `CV de Wilfried NGUEGUIM, développeur full-stack` | `Wilfried NGUEGUIM resume, full-stack developer` | Parcours, compétences, certifications réelles |
| Blog | `Blog de Jack0237 : automatisation, IA et dev web` | `Jack0237 blog: automation, AI and web development` | Thèmes réels des articles |
| Article | `[titre de l'article]` + template | idem | Champ dédié si ajouté (P2), sinon début du contenu sans Markdown, coupé proprement vers 155 caractères |
| ~~Contact~~ | sans objet : la page `/contact` n'existe plus (popup, BRIEF 2026-12-06) | | |
| Admin | `Admin`, `robots: noindex, nofollow` | | |

Les titles hors Accueil sont des propositions de principe, finalisées par `content-writer` quand chaque page sera conçue.

Titres des articles : ils arrivent en capitales depuis n8n. Pour `<title>` et `og:title`, je recommande une version en casse de phrase calculée au rendu (sans toucher Firestore) : un titre tout en capitales se lit mal dans les résultats. À valider (Q5).

### 2.3 Données structurées (JSON-LD)

Injectées côté serveur (`<script type="application/ld+json">`). Validation avec le Rich Results Test et validator.schema.org avant mise en production. Aucune note, aucun avis, aucun chiffre inventé.

| Schéma | Où | Champs clés | Priorité |
|---|---|---|---|
| `Person` (`@id` `https://jack0237.com/#person`) | Layout racine | `name` « Wilfried NGUEGUIM », `alternateName` « Jack0237 », `jobTitle` (selon la langue), `url`, `image` (portrait), `sameAs` GitHub / LinkedIn / X, `knowsAbout` (stack validée) | P0 |
| `WebSite` (`@id` `https://jack0237.com/#website`) | Accueil | `name` « Jack0237 », `alternateName` « Wilfried NGUEGUIM », `url`, `inLanguage` [`fr`, `en`], `publisher` vers `#person`. Pas de `SearchAction` | P0 |
| `ProfilePage` | Accueil (ou CV, selon la structure finale) | `mainEntity` vers `#person`, `dateModified` = date du build | P1 |
| `BlogPosting` | Chaque article | `headline`, `datePublished` ISO 8601 dérivé de l'identifiant `Date.now()` (pas de la chaîne « 26 MAY 2026 »), `author` vers `#person`, `image`, `inLanguage`, `mainEntityOfPage`, `keywords` (tags) | P0 avec la page Blog |
| `BreadcrumbList` | Pages internes | Accueil > Section > Page | P2 |
| `WebApplication` | Fiche Relanceo | `name`, `applicationCategory` « BusinessApplication », `url` de prod, `creator` vers `#person`, **sans** `aggregateRating` ni `offers` inventés | P2 |

Exemple pour l'Accueil FR (valeurs entre crochets à compléter) :

```json
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://jack0237.com/#person",
      "name": "Wilfried NGUEGUIM",
      "alternateName": "Jack0237",
      "jobTitle": "Développeur full-stack et automatisation IA",
      "url": "https://jack0237.com/",
      "image": "https://jack0237.com/[chemin-du-portrait].jpg",
      "sameAs": [
        "https://github.com/jack0237",
        "https://www.linkedin.com/in/ngueguim-wilfried/",
        "https://x.com/Jason_0237"
      ],
      "knowsAbout": ["[stack validée]"]
    },
    {
      "@type": "WebSite",
      "@id": "https://jack0237.com/#website",
      "name": "Jack0237",
      "alternateName": "Wilfried NGUEGUIM",
      "url": "https://jack0237.com/",
      "inLanguage": ["fr", "en"],
      "publisher": { "@id": "https://jack0237.com/#person" }
    },
    {
      "@type": "ProfilePage",
      "url": "https://jack0237.com/",
      "inLanguage": "fr",
      "mainEntity": { "@id": "https://jack0237.com/#person" },
      "dateModified": "[date du build ISO 8601]"
    }
  ]
}
```

Le compte X s'appelle « Jason_0237 » : le relier au même `Person` n'est correct que s'il s'agit bien du même titulaire (Q6).

### 2.4 Sitemap et robots

- `app/sitemap.ts` : pages FR et EN avec `alternates.languages` ; articles lus dans l'**API `api.jack0237.com`** (`/v1/blogs`, Firebase abandonné le 2026-09-27) avec `lastModified` = date de mise à jour de l'article (`updatedAt`, sinon `publishedAt`). `lastmod` des pages : `CONTENT_UPDATED` de `src/lib/site.ts` (voir 6.7). Même période de revalidation que le blog, pour que les articles publiés par n8n y entrent sans rebuild. `/blog` et `/en/blog` n'y figurent pas tant que le blog est vide (`noindex`, 6.7).
- `app/robots.ts` : tout autorisé, ligne `Sitemap: https://jack0237.com/sitemap.xml`. **Ne pas bloquer `/admin` dans robots.txt** : le blocage empêche Google de lire le `noindex`. `/admin` est protégé par `noindex` et par la session de l'API (connexion e-mail et mot de passe).
- Vraies 404 : `notFound()` pour un article inexistant, page `not-found` bilingue (HTTP 404), à la place de la redirection actuelle vers `/`.

### 2.5 Images Open Graph

| Page | Image | Méthode |
|---|---|---|
| Accueil FR / EN | Asset n° 9 de `DESIGN.md`, 1200 x 630, une version par langue | Fichier `opengraph-image.png` statique par segment de langue |
| Projets, CV, Blog | Même gabarit, titre de la page et carte de contenu (**fait le 2026-12-09**, 6.10) | PNG statiques `public/og/og-{projects,resume,blog}-{fr,en}.png` |
| Article | Titre de l'article, et couverture de l'article si c'est une image https lisible, sinon titre seul (**fait le 2026-12-09**, 6.10 ; le visuel de repli n° 8 n'existe plus) | `opengraph-image.tsx` rendu à la demande, cache CDN 300 s |

Balises par page : `og:title`, `og:description`, `og:url` (= canonical), `og:image` (+ dimensions et `alt`), `og:type` (`website`, ou `article` + `article:published_time`), `og:locale` (`fr_FR` / `en_US`) + `og:locale:alternate`, `twitter:card` = `summary_large_image`, `twitter:creator` = `@Jason_0237` si validé (Q6). Mona Sans embarquée dans la génération des images OG.

### 2.6 Blog : sous-domaine ou chemin

**Recommandation : URL canonique `jack0237.com/blog/[id]`, et `blog.jack0237.com` redirigé en 301 / 308.**

| Option | Pour | Contre |
|---|---|---|
| **A. `/blog` canonique, sous-domaine redirigé** (recommandé) | Un seul hôte ; le blog renforce directement le domaine du portfolio ; plus de doublon ; `blog.jack0237.com` continue de mener au bon contenu | Le sous-domaine n'est plus l'adresse affichée |
| B. Sous-domaine servi par réécriture + `canonical` vers `/blog/[id]` | Aucune URL visible ne change | Deux URLs indexables par article ; la canonical n'est qu'un indice pour Google |
| C. Sous-domaine canonique | Séparation nette | Divise les signaux entre deux hôtes |

Redirections (option A) : `blog.jack0237.com/` vers `jack0237.com/blog`, `blog.jack0237.com/<id>` vers `jack0237.com/blog/<id>` (`redirects` avec condition `has: host` dans `next.config`, ou middleware). **Le workflow n8n n'est pas modifié** : il écrit toujours dans Firestore, et le lien du bot Telegram mène au bon article.

Langue des articles : ils sont en anglais aujourd'hui. **Une seule URL par article** (`/blog/[id]`, pas de `/en/blog/[id]`), `lang` de la page = langue de l'article, pas de hreflang tant qu'un article n'a qu'une langue. `/blog` et `/en/blog` listent les mêmes URLs avec le badge de langue prévu par DESIGN.

Slugs (P2) : champ facultatif `slug` écrit par n8n, puis route `/blog/[id]/[slug]` dont la forme courte redirige. Seulement lors d'une évolution volontaire du workflow : `/blog/[id]` doit toujours fonctionner.

### 2.7 Redirections depuis les URLs actuelles

| Ancienne URL | Nouvelle URL | Code | Remarque |
|---|---|---|---|
| `/`, `/projects`, `/resume`, `/blog`, `/blog/[id]` | inchangées | 200 | Aucune redirection |
| `/certifications`, `/en/certifications` | `/resume`, `/en/resume` | 308 (`permanent: true` dans Next.js, traité comme un 301 par Google) | CV et certifications fusionnés ; sans ancre depuis le lot 3 (2026-12-05) : aucune certification publiée, la section est absente |
| `blog.jack0237.com/` | `https://jack0237.com/blog` | 308 | Option A |
| `blog.jack0237.com/[id]` | `https://jack0237.com/blog/[id]` | 308 | Option A |
| `www.jack0237.com/*` | `https://jack0237.com/*` | 308 | DNS `www` à créer + domaine ajouté dans Vercel |
| `http://*` | `https://*` | 308 | Déjà en place |
| URL inconnue | page 404 | 404 | Remplace la redirection client vers `/` |

### 2.8 Core Web Vitals et ambiance cinématique

Les budgets de `DESIGN.md` section 10 (LCP ≤ 2,5 s mobile, CLS ≤ 0,05, INP ≤ 200 ms) sont adaptés. Points SEO en plus :

1. **LCP = mot géant (texte)**. L'animation d'entrée (masque, 1 200 ms) ne doit pas partir d'un état invisible posé par le JS, sinon le LCP est repoussé à la fin de l'animation. État final dans le HTML et le CSS initiaux (règle DESIGN 6.1). À mesurer : LCP avec et sans animation d'entrée, en 4G simulée.
2. **Tout le contenu indexable est dans le HTML serveur** : les 3 derniers articles et le texte des cartes d'automatisation du carrousel compris. Rien de chargé seulement au scroll.
3. **Pas de texte masqué** en attente d'animation (ni `display: none`, ni `visibility: hidden`).
4. **CLS** : hauteur réservée pour le mot géant, `size-adjust` sur la police de repli, dimensions sur toutes les images, bandes en `transform`.
5. **INP** : GSAP, Lenis et shader chargés après le premier affichage ; sélecteur de langue en lien simple, sans JS.
6. **Pas de SDK Firebase client sur les pages publiques**.
7. Mesure : Lighthouse et WebPageTest en préproduction (`ux-qa-auditor`), puis données terrain dans Search Console.

### 2.9 Actions priorisées

**P0 (bloquant pour la mise en ligne de la nouvelle Accueil)**

| # | Action | Impact attendu | Responsable |
|---|---|---|---|
| P0-1 | Supprimer toute trace du template (meta S0umyajit, `soumyajit.vercel.app`, image tierce, manifest « React App ») ; métadonnées propres par page (title, description, canonical, OG, Twitter) | Partages sociaux sous la bonne identité ; titres pertinents dans Google | `frontend-developer` |
| P0-2 | Rendu serveur de l'Accueil, un seul H1 « Wilfried NGUEGUIM », un H2 par scène (section 3.3) | Nom et métier lisibles par tous les robots dès le HTML | `frontend-developer` |
| P0-3 | `/` + `/en`, hreflang réciproques + `x-default`, `lang` correct, sélecteur en liens réels | Chaque langue indexée, sans doublon | `frontend-developer` |
| P0-4 | JSON-LD `Person` + `WebSite` validés | Aide Google à relier nom, pseudo et profils (panneau d'entité possible, jamais garanti) | `frontend-developer` |
| P0-5 | Sitemap dynamique, robots.txt propre, vraies 404, `noindex` sur `/admin` | Découverte rapide des pages et articles, fin des soft 404 | `frontend-developer` |
| P0-6 | Image OG de l'Accueil FR et EN (asset n° 9) | Aperçu soigné sur LinkedIn, X, Slack | `visual-asset-curator` |
| P0-7 | Après bascule : Google Search Console (propriété de domaine) et Bing Webmaster Tools, envoi du sitemap | Indexation rapide, suivi des requêtes réelles | Utilisateur |

Si la bascule Next.js prend plus de 2 ou 3 semaines : correctif immédiat des meta de `public/index.html` sur le site CRA actuel (Q8).

**P1**
- Redirection `www` vers l'apex.
- Blog : sous-domaine redirigé, `BlogPosting`, OG par article, `generateMetadata` depuis Firestore.
- `ProfilePage`.
- Maillage interne : Accueil vers Projets, Services, Blog ; chaque article vers Projets et Contact ; ancres descriptives (« Voir Relanceo », jamais « cliquez ici »).
- `alt` descriptifs et bilingues (« Portrait de Wilfried NGUEGUIM » / « Portrait of Wilfried NGUEGUIM »).
- Lighthouse avant (CRA) et après (préproduction).
- Renseigner `https://jack0237.com` dans les profils GitHub, LinkedIn et X (réciprocité des `sameAs`).

**P2**
- Slugs et `metaDescription` écrits par n8n (évolution volontaire du workflow, Q4).
- Titles d'articles en casse de phrase (Q5).
- `BreadcrumbList`, `WebApplication` pour Relanceo.
- Revalidation à la demande en fin de workflow n8n.
- Articles bilingues (champ `lang`, hreflang entre traductions).
- Contenus de niche : études de cas des automatisations, articles « comment j'ai automatisé X avec n8n ».

---

## 3. Page d'Accueil : spécifications SEO

### 3.1 Requêtes cibles

Aucun volume n'est connu à ce jour : la hiérarchie ci-dessous repose sur l'intention, pas sur des chiffres. Search Console dira après quelques semaines quelles requêtes amènent réellement des visiteurs.

| Groupe | Requêtes FR | Requêtes EN | Rôle de l'Accueil |
|---|---|---|---|
| **Marque, nom** (priorité 1, objectif : première position) | « Wilfried NGUEGUIM », « NGUEGUIM Wilfried », « Wilfried NGUEGUIM développeur » | « Wilfried NGUEGUIM », « Wilfried NGUEGUIM developer » | Page cible principale. Le nom figure dans le title, le H1, la description, le JSON-LD, l'`alt` du portrait |
| **Marque, pseudo** (priorité 1) | « Jack0237 », « jack0237 portfolio » | « Jack0237 » | Pseudo dans la description, la signature visible, `alternateName`, le logo texte de la navbar (texte réel, pas une image) |
| **Métier** (priorité 2, concurrence forte, visée à moyen terme) | « développeur full-stack », « développeur full-stack freelance », « développeur React Next.js » | « full-stack developer », « freelance full-stack developer », « React Next.js developer » | Présent dans le title et le texte ; le positionnement se gagnera plutôt par la page Projets et le blog |
| **Niche automatisation** (priorité 2, meilleure chance hors marque) | « développeur n8n », « freelance n8n », « automatisation n8n », « automatisation IA pour TPE », « expert automatisation n8n IA » | « n8n developer », « n8n freelancer », « n8n automation expert », « AI automation developer » | Scène Services (carte 03) et scène Projets (automatisations) ; renfort par les articles de blog |
| **Produit** (priorité 3) | « Relanceo », « logiciel relance factures TPE » | « Relanceo » | Mention sur l'Accueil ; la page cible sera la fiche projet (ou le site de Relanceo) |

Un modificateur géographique (« développeur n8n [ville] ») peut devenir très efficace pour la clientèle freelance : dépend de la ville que l'utilisateur accepte d'afficher (Q3).

### 3.2 Title et meta description

| | FR (`/`) | EN (`/en`) |
|---|---|---|
| **Title** (recommandé) | `Wilfried NGUEGUIM \| Dev full-stack & automatisation IA` (54 caractères) | `Wilfried NGUEGUIM \| Full-stack & AI automation developer` (56 caractères) |
| Title (variante avec pseudo) | `Wilfried NGUEGUIM (Jack0237), dev full-stack et IA` (50 caractères) | `Wilfried NGUEGUIM (Jack0237), full-stack and AI dev` (51 caractères) |
| **Meta description** | `Wilfried NGUEGUIM (Jack0237), développeur full-stack : sites, applis web et mobiles, automatisations n8n et IA. Projets en production, blog et contact.` (151 caractères) | `Wilfried NGUEGUIM (Jack0237), full-stack developer: websites, web and mobile apps, n8n and AI automations. Live projects, blog and contact details.` (147 caractères) |
| `og:title` | identique au title | identique au title |
| `og:description` | version courte possible : `Dev full-stack et automatisation n8n / IA. Projets, services et blog.` | `Full-stack developer and n8n / AI automation. Projects, services and blog.` |

Le title recommandé met le nom en tête (requête n° 1) et reprend mot pour mot le titre validé du brief. Le pseudo passe dans la description, où il reste visible dans les résultats. Pas de `\| Jack0237` en suffixe sur l'Accueil (title absolu), pour ne pas dépasser 60 caractères.

Si `content-writer` ajuste la phrase de valeur, la description peut en reprendre l'idée, en gardant le nom, « Jack0237 », « full-stack » et « n8n » dans les 120 premiers caractères.

### 3.3 Structure des titres (alignée sur les 6 scènes de `DESIGN.md`)

Règle : **un seul H1**, un H2 par scène, H3 pour les éléments (projets, services, articles). Les étiquettes mono (« ÉTAPE 02 · PROJETS ») sont du texte décoratif, pas des titres (`<p>` ou `<span>`). Les noms narratifs internes (« L'expédition », « Le journal de bord ») ne servent pas de titres.

| Scène | Balise | FR | EN |
|---|---|---|---|
| 01 Hero | **H1** | `Wilfried NGUEGUIM` (prénom en italique serif, NGUEGUIM géant, dans le même H1) | identique |
| 01 Hero | `<p>` juste après le H1 | `Dev full-stack & automatisation IA` | `Full-stack & AI automation developer` |
| 02 Projets | H2 | `Projets` | `Projects` |
| 02 | H3 | `Relanceo` | `Relanceo` |
| 02 | H3 (sous-bloc) | `Automatisations n8n / IA` (titre de la partie B, en H3 car sous « Projets ») | `n8n / AI automations` |
| 02 | H4 | nom de chaque automatisation | idem |
| 03 Services | H2 | `Services` | `Services` |
| 03 | H3 x 3 | `Sites et applis web`, `Applis mobiles`, `Automatisations n8n / IA` | `Websites and web apps`, `Mobile apps`, `n8n / AI automations` |
| 04 Stack | H2 | `Stack` | `Stack` |
| 04 | H3 (groupes, facultatif) | `Front`, `Back`, `Mobile`, `Automatisation / IA`, `Infra` | `Front end`, `Back end`, `Mobile`, `Automation / AI`, `Infra` |
| 05 Blog | H2 | `Blog` | `Blog` |
| 05 | H3 x 3 | titre de chaque article (avec `lang` de l'article) | idem |
| 06 Appel final | H2 | `Contact` (étiquette visible de la scène, à styler en titre de scène) ou l'invitation elle-même si le design préfère | `Contact` |

Pourquoi le titre de métier hors du H1 : un H1 court et identique dans les deux langues donne un signal très net sur le nom, et le métier est déjà porté par le title, la description et le texte adjacent. Mettre le métier dans le H1 est acceptable aussi (léger gain sur « développeur full-stack », au prix d'un H1 long et traduit) : je recommande la version courte.

Scène 06 : `DESIGN.md` ne prévoit pas de titre de scène visible. Il faut **un H2 visible** (pas de titre caché pour les seuls robots). Deux solutions : l'étiquette « CONTACT » stylée comme titre de scène, ou l'invitation en italique serif balisée en H2. À arbitrer entre `design-director` et `content-writer`.

### 3.4 Consignes mots-clés par scène (pour `content-writer`)

Règles générales : écrire pour le recruteur et le client d'abord ; chaque mot-clé apparaît naturellement, une à deux fois par scène au plus ; aucun bourrage, aucun texte caché ; aucun chiffre, client ou résultat inventé ; aucun tiret cadratin. Les deux langues sont rédigées, pas traduites mot à mot : l'EN utilise les formulations que tape un recruteur anglophone (« full-stack developer », « n8n developer »).

| Scène | Mots-clés à placer | Où | À éviter |
|---|---|---|---|
| 01 Hero | Wilfried NGUEGUIM, Jack0237, développeur full-stack / full-stack developer, automatisation IA, n8n | Phrase de valeur : citer ce que tu construis (sites, applis, automatisations n8n et IA) et pour qui. Signature « Jack0237 » en texte réel. `alt` du portrait : « Portrait de Wilfried NGUEGUIM » | Formules creuses (« passionné par le code »), jargon d'expédition dans l'information clé |
| 02 Projets | Relanceo, SaaS, relance de factures, TPE, n8n, automatisation, IA, noms réels des outils (Gemini, Firestore...) | « Le problème » : vocabulaire du client (« relancer les factures impayées », « TPE ») ; « Ce que ça fait » : verbes concrets ; cartes d'automatisation : ce qui est automatisé, avec quel déclencheur et quelle sortie, en une phrase ; `aria-label` des schémas descriptif | Le nom du client d'Ad Studio nulle part, ni dans le texte, ni dans `alt`, ni dans les métadonnées ; tout chiffre de résultat non fourni |
| 03 Services | création de site web, application web, application mobile, automatisation n8n, automatisation IA, développeur freelance (si l'utilisateur est ouvert au freelance) | H3 des cartes (voir 3.3) ; 2 lignes par carte : pour qui et quel résultat ; lien « Voir les services et me contacter » (ancre descriptive) | Tarifs, délais ou garanties non fournis ; icônes et adjectifs génériques |
| 04 Stack | Noms exacts des outils validés (React, Next.js, Node.js, Firebase, PostgreSQL, Supabase, Expo / React Native, Flutter, n8n, API Gemini, Docker, Traefik : liste à valider) | Nom de chaque outil en texte (`aria-label` ou libellé visible), pas seulement le logo ; étiquettes de groupe | Barres ou pourcentages de maîtrise ; outils jamais utilisés |
| 05 Blog | Titres réels des articles ; accroche italique qui dit de quoi parle le blog (automatisation, IA, dev web) | Accroche de scène ; lien « Tout le blog » | Réécrire les titres des articles (ils viennent de Firestore) |
| 06 Appel final | recruter / embaucher, mission freelance, projet, contact, CV (selon la disponibilité réelle validée) | Invitation : dire clairement ce que le visiteur peut proposer (CDI, mission, projet) ; bouton « Télécharger mon CV » avec le nom de fichier explicite (`CV-Wilfried-NGUEGUIM.pdf` recommandé plutôt que `RN_CV_NGUEGUIM_WILFRIED.pdf`) | Promesse de disponibilité non confirmée |

Libellés de liens : toujours descriptifs et distincts (« Voir Relanceo en ligne », « Tous les projets », « Lire l'article : [titre] » en libellé accessible), pour le maillage interne et l'accessibilité.

---

## 4. Questions ouvertes pour l'utilisateur

1. **Langue par défaut** : français à la racine et anglais sous `/en` (recommandé), ou anglais par défaut si le recrutement international est la priorité ?
2. **Blog** : acceptez-vous que `blog.jack0237.com` redirige vers `jack0237.com/blog` (recommandé, le sous-domaine continue de fonctionner), ou tenez-vous à ce que le sous-domaine reste l'adresse affichée ?
3. **Ville** à afficher (métadonnées du hero, requêtes locales type « développeur n8n [ville] ») : laquelle, ou aucune ?
4. **Workflow n8n** : êtes-vous d'accord pour le faire évoluer plus tard (champ `slug`, `metaDescription`, `lang`, appel de revalidation), ou doit-il rester strictement tel quel ?
5. **Titres d'articles** : les afficher en casse de phrase dans les résultats Google et les aperçus sociaux (recommandé), tout en gardant les capitales à l'écran ?
6. **Compte X `Jason_0237`** : est-ce bien votre compte, à relier à votre identité (`sameAs`, `twitter:creator`) ?
7. **Disponibilité** : recherchez-vous un CDI, des missions freelance, ou les deux ? Cela change les mots-clés des scènes 03 et 06.
8. **Correctif immédiat** : voulez-vous que je corrige dès maintenant les meta du site CRA actuel (`public/index.html`, qui affiche encore « S0umyajit ») en attendant la bascule Next.js ?
9. **Accès** : avez-vous déjà Google Search Console sur `jack0237.com` ? Sinon, il faudra valider le domaine (enregistrement DNS) au moment de la bascule.
10. **`www`** : voulez-vous créer l'enregistrement DNS `www` (redirigé vers `jack0237.com`) ?

---

## 5. Sources consultées

- Google Search Central, « Tell Google about localized versions of your page » (hreflang, réciprocité, `x-default`, pas de redirection automatique), consulté le 2026-09-25 : https://developers.google.com/search/docs/specialty/international/localized-versions
- Next.js, `generateMetadata` et champs `metadataBase`, `alternates`, métadonnées en streaming et `htmlLimitedBots` (doc 16.3), consulté le 2026-09-25 : https://nextjs.org/docs/app/api-reference/functions/generate-metadata
- À revérifier au moment de l'implémentation : conventions de fichiers `sitemap`, `robots`, `opengraph-image` (https://nextjs.org/docs/app/api-reference/file-conventions/metadata), données structurées `ProfilePage` et `Article` de Google (https://developers.google.com/search/docs/appearance/structured-data/profile-page, https://developers.google.com/search/docs/appearance/structured-data/article), Core Web Vitals (https://web.dev/articles/vitals).

---

## 6. Refonte 2 : audit et plan (2026-12-08)

Rédigé par `seo-strategist` sur la branche `redesign/v2`. Preuves : `curl` en lecture sur la production (jack0237.com, 8 pages et quelques URL de test), lecture du code, un Lighthouse local sur un build de production (port 3191, serveur arrêté ensuite). Aucune modification de code. Les sections 1 à 5 ci-dessus restent l'historique de septembre : voir 6.4 pour ce qui est devenu faux.

### 6.1 Constats

**Vérifié en production (curl)**

| # | Constat | Preuve | Verdict |
|---|---|---|---|
| C1 | `robots.txt` correct : `Allow: /` et ligne `Sitemap: https://jack0237.com/sitemap.xml`. `/admin` non bloqué, il porte `noindex, nofollow`. | `curl /robots.txt`, `curl /admin` (meta robots) | OK |
| C2 | Sitemap valide : 8 URLs (4 pages FR + 4 EN), alternates `fr`, `en`, `x-default` réciproques et identiques sur les deux versions. | `curl /sitemap.xml` | OK |
| C3 | **`lastmod` identique pour toutes les URLs** (`2026-12-08T13:14:17.645Z` = date du build) : Google finit par ignorer un `lastmod` non fiable. Les priorités affichent `0.7000000000000001` (flottant). | `curl /sitemap.xml`, `sitemap.ts` (`BUILD_DATE_ISO`, `priority - 0.1`) | À corriger |
| C4 | **Le blog est vide** : l'API renvoie `{"items":[],"total":0}`, `/blog` affiche « Aucun article publié pour le moment », le sitemap ne contient aucun article. Aucun `BlogPosting` ne peut être testé en production. | `curl api.../v1/blogs`, `curl /blog` | Bloquant pour le trafic via le blog |
| C5 | Accueil, Projets, CV, Blog FR et EN : title, description, canonical auto-référent, hreflang `fr` / `en` / `x-default` (FR), `og:*` complets (image 1200x630, `alt`, `locale`, `locale:alternate`), `twitter:*`, un seul `h1`, `<html lang>` correct. HTML complet sans JavaScript (90 Ko sur `/`). | `curl` des 8 URLs | OK |
| C6 | JSON-LD : `Person` (avec `sameAs` GitHub, LinkedIn, X) sur toutes les pages ; `WebSite` + `ProfilePage` sur Accueil FR et EN. **Pas** de `BreadcrumbList`, pas de `knowsAbout`, pas de `ProfilePage` sur le CV. | `curl` + parsing JSON-LD | Partiel |
| C7 | **Toutes les pages partagent la même image OG** (`/og/og-home-fr.png` ou `-en.png`, 70 871 octets) et le même `og:image:alt` (celui de l'Accueil), y compris Projets, CV, Blog. | `curl` des pages internes | À améliorer |
| C8 | Redirections : `http` vers `https` 308 ; `/projects/` vers `/projects` 308 ; `/en/` vers `/en` 308 ; `blog.jack0237.com` vers `/blog` 308 ; URL inconnue = vrai 404 avec `noindex, follow` ; `/contact` = 404 (la page n'existe plus, la popup l'a remplacée). | `curl -w %{http_code}` | OK |
| C9 | **`www.jack0237.com` ne répond pas** (échec de connexion en http et https, code 000). Un lien en `www` tombe dans le vide. | `curl` | Ouvert depuis septembre (A7) |
| C10 | Aucune balise ni fichier de vérification Search Console ou Bing dans le code ni dans `public/`. | `grep verification src`, `ls public` | À préparer |
| C11 | Les CV PDF sont servis en 200 sans `X-Robots-Tag` : ils seront indexables. Aucun numéro de téléphone détecté dans les deux PDF (recherche de séquences de chiffres). | `curl -I`, `pdftotext` | OK, à garder en tête |
| C12 | Pages `/projects`, `/resume`, `/blog` : le `<title>` est un titre absolu court et clair ; longueurs des descriptions de 122 à 149 caractères (cible 140 à 160). | calcul sur les valeurs servies | Mineur |

**Vérifié par Lighthouse local** (build de production, `next start` port 3191, `lighthouse` du dépôt, Chrome headless)

| Page | Profil | Perf. | SEO | Accessibilité | LCP | CLS | TBT |
|---|---|---|---|---|---|---|---|
| `/` | mobile | 99 | 100 | 100 | 1,1 s | 0 | 120 ms |
| `/en` | mobile | 98 | 100 | 100 | 1,1 s | 0 | 160 ms |
| `/` et `/en` | desktop | 100 | 100 | 100 | 0,3 s | 0 | 0 ms |

Lecture : les Core Web Vitals ne sont pas un frein au référencement. Mesure de laboratoire sur une machine locale, pas de données terrain : les vraies valeurs viendront du rapport « Core Web Vitals » de Search Console (après quelques semaines de trafic). Seules les pages `/` et `/en` ont été mesurées (au plus 4 passes, pas de PageSpeed en masse).

**Non vérifié** : rendu côté Google (inspection d'URL impossible sans Search Console), indexation réelle (opérateur `site:` non interrogé), validité des rich results (Rich Results Test non lancé), `BlogPosting` en production (aucun article).

### 6.2 Plan d'actions

Rôles : `frontend-developer` (FD), `content-writer` (CW), utilisateur (U). Effort : S moins d'une heure, M quelques heures, L une journée ou plus.

**P1 : à faire maintenant**

| # | Action | Fichier | Rôle | Effort |
|---|---|---|---|---|
| P1-1 | **Vérifier le domaine dans Google Search Console** (propriété « Domaine », enregistrement DNS TXT chez le registrar), envoyer `https://jack0237.com/sitemap.xml`, puis demander l'indexation de `/`, `/en`, `/projects`, `/resume`, `/blog` par « Inspection d'URL ». Sans cela, aucune mesure et une indexation lente. | hors code | U | S |
| P1-2 | **Même chose sur Bing Webmaster Tools** (import possible depuis Search Console en un clic) ; Bing alimente aussi DuckDuckGo et d'autres moteurs. | hors code | U | S |
| P1-3 | **Faire publier des articles** : le blog est vide, donc `/blog` est une page mince et le sitemap n'a aucun article. Vérifier pourquoi le workflow n8n n'alimente plus l'API (ou ne l'a jamais fait sur la nouvelle base), puis publier les premiers articles ciblant les requêtes de 6.3. C'est le levier de trafic hors marque le plus important. | workflow n8n, API | U (puis CW pour les sujets) | M |
| P1-4 | **Créer l'enregistrement DNS `www`** et ajouter `www.jack0237.com` au projet Vercel avec redirection 308 vers l'apex (aujourd'hui injoignable). | DNS, Vercel | U | S |
| P1-5 | **Fait le 2026-12-08** (6.7). **`lastmod` réel dans le sitemap** : date de dernière modification propre à chaque page (constante par page mise à jour avec le contenu, ou date du dernier commit qui la touche) au lieu de la date de build ; arrondir les priorités (`Math.round(x*10)/10`) ou supprimer `priority` et `changeFrequency`, ignorés par Google. | `src/app/sitemap.ts`, `src/lib/site.ts` | FD | S |
| P1-6 | **Fait le 2026-12-09 (6.10)** : une image et un `alt` par page et par langue, image générée par article. **Image OG et `alt` propres à chaque page** (Projets, CV, Blog) : un gabarit 1200x630 avec le titre de la page, ou `opengraph-image.tsx`. Aujourd'hui toutes les pages partagent l'image et l'alt de l'Accueil. | `src/site/metadata.ts`, `public/og/` | FD (+ `visual-asset-curator` pour le gabarit) | M |
| P1-7 | **Renseigner `https://jack0237.com` dans les profils GitHub, LinkedIn et X**, avec le même nom (« Wilfried NGUEGUIM ») et le même titre : réciprocité des `sameAs`, premiers liens entrants. | hors code | U | S |

**P2 : dans le mois**

| # | Action | Fichier | Rôle | Effort |
|---|---|---|---|---|
| P2-1 | **Fait le 2026-12-08** (6.7). `BreadcrumbList` sur Projets, CV, Blog et article (Accueil > page), et sur l'article Accueil > Blog > titre. | `src/site/components/`, pages | FD | S |
| P2-2 | **Décision du 2026-12-08 : pas d'e-mail dans le JSON-LD** (`knowsAbout` et `description` restent possibles, non faits). `Person` enrichi : `knowsAbout` (stack validée uniquement, sans niveau), `description`, `email` seulement si l'utilisateur accepte de l'exposer. Le téléphone n'y figure jamais. | `src/site/RootDocument.tsx` | FD | S |
| P2-3 | **Fait le 2026-12-08** : textes de 6.3 validés tels quels et en production. Titles et descriptions à revoir (tableau 6.3, **soumis à validation**). | pages, `src/i18n/` | CW puis FD | S |
| P2-4 | Maillage interne : l'article renvoie vers Projets (Relanceo) et le bouton de contact ; la page Projets renvoie vers les articles qui traitent du même sujet ; l'Accueil renvoie vers `/blog` (déjà le cas) et vers chaque projet par une ancre descriptive. Vérifier que le texte des liens n'est jamais « en savoir plus » seul. | composants projets et blog | CW + FD | M |
| P2-5 | **Fait le 2026-12-09 (6.9), dans `/api/revalidate`, sans changement du workflow n8n.** Notifier les moteurs des nouveaux articles : revalidation à la demande déjà en place, y ajouter un ping IndexNow (Bing, Yandex) en fin de workflow n8n. Nécessite un fichier clé dans `public/` (clé générée par l'utilisateur, jamais inventée). Google n'utilise pas IndexNow : il se fie au sitemap. | `public/<clé>.txt`, workflow n8n | FD + U | M |
| P2-6 | **Décidé et fait le 2026-12-08** : `noindex, follow` tant qu'aucun article (6.7). Décider du sort de `/blog` tant qu'il est vide : si l'envoi d'articles tarde plus de deux semaines, poser `noindex, follow` sur la liste vide pour ne pas indexer une page sans contenu, puis le retirer à la publication du premier article. | `src/app/(fr)/blog/page.tsx`, `(en)/en/blog/page.tsx` | FD | S |
| P2-7 | **Décision du 2026-12-08 : PDF laissés indexables, rien à faire.** Poser un `X-Robots-Tag: noindex` sur les PDF si l'utilisateur ne veut pas voir le CV dans les résultats (décision à prendre ; sinon les laisser indexables : un CV bien nommé peut servir la requête de marque). | `next.config.ts` (`headers`) | FD | S |
| P2-8 | **Préparé le 2026-12-08** (variables d'environnement, 6.7) ; jetons à fournir par l'utilisateur. Balise de vérification Search Console / Bing en repli, si la voie DNS n'est pas possible : `metadata.verification` avec le jeton fourni par l'utilisateur. Le jeton n'existe qu'après l'ouverture de la propriété : ne rien inventer. | `src/site/metadata.ts` | FD (après U) | S |

**P3 : suivi et finitions**

| # | Action | Fichier | Rôle | Effort |
|---|---|---|---|---|
| P3-1 | Après 2 à 4 semaines : lire le rapport Performances de Search Console (requêtes, pages, CTR) et réajuster les titles. | hors code | U + `seo-strategist` | S |
| P3-2 | Valider `Person`, `WebSite`, `ProfilePage` et le premier `BlogPosting` avec le Rich Results Test et validator.schema.org. | hors code | `seo-strategist` | S |
| P3-3 | **Fait le 2026-12-09 (6.10)**, avec P1-6 : image générée par article (`opengraph-image.tsx`), à contrôler sur le premier article publié. `og:image` par article : couverture si disponible, sinon gabarit avec titre. | `src/app/(fr)/blog/[id]/page.tsx` | FD | S |
| P3-4 | Descriptions du manifeste et du `canonical` de l'Accueil : le canonical est `https://jack0237.com` (sans `/`) alors que le sitemap et le JSON-LD utilisent `https://jack0237.com/` ; Google normalise la racine, aucun effet attendu, à harmoniser lors d'une prochaine passe. | `src/site/metadata.ts` | FD | S |
| P3-5 | Articles bilingues (`lang`, hreflang entre traductions) quand le volume le justifie. | API, blog | CW + FD | L |

### 6.3 Requêtes cibles, titres et descriptions

**Requêtes par page** (aucun volume mesuré : à confirmer dans Search Console)

| Page | Requête principale | Requêtes secondaires |
|---|---|---|
| Accueil FR / EN | « Wilfried NGUEGUIM », « Jack0237 » | « développeur full-stack », « développeur n8n », « full-stack developer », « n8n developer » |
| Projets | « Relanceo », « automatisation n8n » | « logiciel relance factures TPE », « projets développeur full-stack », « n8n IA workflow exemple » |
| CV | « Wilfried NGUEGUIM CV » | « CV développeur full-stack React Node », « full-stack developer resume React Node » |
| Blog et articles | une requête longue par article | « automatiser [tâche] avec n8n », « n8n Gemini workflow », « n8n tutorial », « automatiser un blog avec l'IA » |

Pistes d'articles réalistes (en lien avec ce que l'utilisateur a réellement construit : blog automatique, recaps manga, Flux, Relanceo) : « Comment j'ai automatisé la publication de mon blog avec n8n et Gemini », « Pipeline n8n : de l'API Jikan à une vidéo de recap », « Relancer des factures impayées : ce que j'ai appris en construisant Relanceo ». Aucune statistique ni résultat à inventer.

**Textes proposés** : **validés tels quels par l'utilisateur le 2026-12-08 (FR et EN) et en production** (`src/i18n/dictionaries.ts`, reportés dans `docs/CONTENT.md`).

Les textes actuels sont corrects (nom en tête, mots-clés présents, longueurs correctes). Les propositions ajoutent seulement l'angle « n8n » et « freelance » (disponibilité CDI et freelance confirmée au BRIEF) et retirent la mention « rédigés avec Gemini » de la description du blog, qui n'aide pas à être cliqué. Les nombres entre parenthèses sont les longueurs.

| Page | FR actuel | FR proposé | EN actuel | EN proposé |
|---|---|---|---|---|
| Accueil, description | `Wilfried NGUEGUIM (Jack0237), développeur full-stack : applis web et mobiles, automatisations n8n et IA. Relanceo en ligne, projets, blog et contact.` (149) | `Wilfried NGUEGUIM (Jack0237), développeur full-stack et freelance n8n : sites, applis web et mobiles, automatisations IA. Relanceo en ligne, projets et contact.` (160) | `Wilfried NGUEGUIM (Jack0237), full-stack developer: web and mobile apps, n8n and AI automations. Relanceo is live. Projects, blog and contact.` (142) | `Wilfried NGUEGUIM (Jack0237), full-stack developer and n8n freelancer: websites, web and mobile apps, AI automations. Relanceo is live. Projects and contact.` (157) |
| Projets, title | `Projets : Relanceo, automatisations n8n et IA, apps` (51) | `Projets de Wilfried NGUEGUIM : Relanceo et automatisations n8n` (62) | `Projects: Relanceo, n8n and AI automations, apps` | `Projects by Wilfried NGUEGUIM: Relanceo and n8n automations` (59) |
| Blog, title | `Blog de Jack0237 : automatisation, IA et dev web` | `Blog de Jack0237 : automatisation n8n, IA et développement web` (62) | `Jack0237 blog: automation, AI and web development` | `Jack0237 blog: n8n automation, AI and web development` (53) |
| Blog, description | `Blog de Jack0237 (Wilfried NGUEGUIM) : articles sur l'automatisation, l'IA et le développement web, rédigés avec Gemini et publiés par n8n.` (139) | `Blog de Jack0237 (Wilfried NGUEGUIM) : articles sur l'automatisation n8n, l'IA et le développement web.` (103) | `Jack0237 blog by Wilfried NGUEGUIM: articles on automation, AI and web development, written with Gemini and published through n8n.` | `Jack0237 blog by Wilfried NGUEGUIM: articles on n8n automation, AI and web development.` (87) |

Le title Accueil et le title CV sont conservés. Les titles proposés dépassent de peu 60 caractères en français : acceptable (Google réécrit si besoin), à raccourcir si l'utilisateur préfère. Les descriptions de Blog proposées sont courtes : à rallonger quand les premiers articles existeront.

**Données structurées utiles, par ordre d'intérêt** : `Person` + `WebSite` (en place) ; `ProfilePage` (en place sur l'Accueil) ; `BlogPosting` (en place dans le code, à valider dès le premier article) ; `BreadcrumbList` (P2-1). `WebApplication` pour Relanceo reste facultatif (P3) : Google n'affiche pas de résultat enrichi pour un portfolio personnel, le gain est la compréhension d'entité, pas un rich result.

### 6.4 Ce que `docs/SEO.md` dit de faux ou de périmé

Corrigé le 2026-12-08 dans les sections concernées (bandeau « obsolète » en section 1, `/contact` barré en 2.1 et 2.2, API à la place de Firestore en 2.2 et 2.4, image OG en 2.5). La liste reste ici pour mémoire.

- Section 1 (audit du site CRA : A1 à A13) : **obsolète**, le site Next.js l'a remplacé. A7 (`www`) reste le seul point encore ouvert (C9).
- Section 2.1 et 2.2 : le tableau d'URLs liste `/contact` : **cette page n'existe pas** (404), la popup de contact l'a remplacée (BRIEF, décision du 2026-12-06). Les titles `Contact et services` n'ont donc plus d'objet.
- Section 2.4 : `sitemap.ts` « articles lus dans Firestore » : la source est l'API `api.jack0237.com`. Firebase est abandonné depuis le 2026-09-27.
- Section 2.5 : « une image OG par page » n'est pas réalisée (C7).
- Section 2.9 : P0-1 à P0-5 sont **faits** (C1, C2, C5, C6, C8) ; P0-6 est fait (image Accueil) ; P0-7 (Search Console, Bing) est **toujours à faire** (P1-1, P1-2).
- Section 3.2 : les descriptions proposées en septembre ne sont pas celles en production (qui sont dans 6.3) ; la production fait foi.
- Section 4, Q8 (correctif CRA) : sans objet. Q9 et Q10 : toujours ouvertes (P1-1, P1-4).

### 6.5 Indexation : qui fait quoi

**Seul l'utilisateur peut** (comptes et DNS) :
1. Ouvrir Google Search Console, propriété « Domaine » `jack0237.com`, valider par enregistrement DNS TXT.
2. Envoyer `https://jack0237.com/sitemap.xml`, inspecter puis demander l'indexation de `/`, `/en`, `/projects`, `/resume`, `/blog` (quota quotidien limité : quelques URLs suffisent, Google suit ensuite les liens).
3. Ouvrir Bing Webmaster Tools (import depuis Search Console), envoyer le sitemap.
4. Créer l'enregistrement DNS `www` et l'ajouter dans Vercel.
5. Mettre le site dans les profils GitHub, LinkedIn et X ; remettre le workflow n8n en marche.
6. Générer une clé IndexNow si P2-5 est retenu (fait le 2026-12-09, voir 6.9).

**Le code peut préparer** (sans valeur inventée) : `metadata.verification` ou un fichier de vérification, **seulement avec le jeton que Google ou Bing fournira** ; le fichier clé IndexNow ; `lastmod` fiable (P1-5). Rien d'autre n'est nécessaire pour l'indexation : robots, sitemap, canonical, hreflang et 404 sont déjà corrects.

**À savoir** : l'indexation d'un site neuf prend de quelques jours à quelques semaines et n'est jamais garantie ; la requête « Jack0237 » dépend aussi de la concurrence sur ce pseudo et des liens entrants.

### 6.6 Sources

- Google Search Central : sitemaps (« `lastmod` utilisé seulement s'il est constamment exact », `priority` et `changefreq` ignorés) et hreflang, https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap, https://developers.google.com/search/docs/specialty/international/localized-versions
- IndexNow : https://www.indexnow.org/documentation
- Les consignes Google ci-dessus sont citées de mémoire des pages officielles, à relire au moment de l'implémentation de P1-5.

### 6.7 Mise en oeuvre du 2026-12-08 (`frontend-developer`)

Décisions de l'utilisateur du 2026-12-08 : textes de 6.3 validés tels quels ; `/blog` en `noindex, follow` tant qu'il est vide ; CV PDF indexables (P2-7, rien à faire) ; pas d'e-mail dans `Person` (P2-2).

| Action | Mise en oeuvre | Fichiers |
|---|---|---|
| Textes 6.3 | Description de l'Accueil, titles Projets et Blog, description du Blog, FR et EN, recopiés à l'identique (espace insécable avant « : » en français, règle des dictionnaires). | `src/i18n/dictionaries.ts` |
| P2-6 blog vide | `generateMetadata` des deux listes : `robots: noindex, follow` si l'API ne renvoie aucun article. Au premier article, la page redevient indexable à sa régénération (ISR 300 s ou revalidation à la demande du tag `blogs`) et entre au sitemap en même temps, FR et EN ensemble (même lecture d'API) : hreflang toujours réciproques, jamais une URL `noindex` dans le sitemap. API en erreur : page laissée indexable (seule une liste vide confirmée par l'API pose le `noindex`, AUDIT SEO-01). Le sitemap est rendu à la demande (jamais au build) ; API en erreur sans liste en cache = 500 plutôt qu'un sitemap sans articles. | `src/site/metadata.ts` (`blogMetadata`), `src/app/(fr)/blog/page.tsx`, `src/app/(en)/en/blog/page.tsx`, `src/app/sitemap.ts` |
| P1-5 `lastmod` | Pages : `CONTENT_UPDATED` (une date par page, FR et EN ensemble), **à mettre à jour à la main dans le commit qui change le contenu** de la page ; Accueil et Blog prennent la plus récente avec la date du dernier article (l'Accueil affiche les 3 derniers). Articles : `updatedAt` de l'API, sinon `publishedAt`. Priorités en dixièmes exacts (FR 1 / 0.8 / 0.7 / 0.7, EN un dixième de moins, articles 0.6). Le `dateModified` du `ProfilePage` suit la même date (plus la date du build). | `src/lib/site.ts`, `src/app/sitemap.ts`, `src/lib/api.ts` (`postUpdatedISO`), `src/site/home/HomePage.tsx` |
| P1-6 léger | `og:image:alt` et `twitter:image:alt` propres à chaque page, qui décrivent l'image réellement servie (image de l'Accueil : nom, métier, aperçu illustratif du tableau de bord de Relanceo) sous l'angle de la page. Article : titre si couverture, sinon le texte de l'image du site. Aucune nouvelle image. | `src/i18n/dictionaries.ts` (`ogAlt`), `src/site/metadata.ts`, `src/app/(fr)/blog/[id]/page.tsx` |
| P2-1 | `BreadcrumbList` : Accueil > Projets, Accueil > CV, Accueil > Blog (FR et EN, noms = H1 de la page), Accueil > Blog > titre sur l'article (dans la langue de l'article, dans le même `@graph` que `BlogPosting`, qui gagne `dateModified` et un `author` / `publisher` `Person` en ligne, AUDIT SEO-02 et SEO-04). | `src/site/components/JsonLd.tsx`, `ProjectsPage.tsx`, `ResumePage.tsx`, `BlogListPage.tsx`, article |
| P2-8 | `metadata.verification` lu dans `GOOGLE_SITE_VERIFICATION` et `BING_SITE_VERIFICATION` (`msvalidate.01`) au build ; vides = aucune balise. Documentées sans valeur dans `.env.example`. Après ajout dans Vercel : redéployer. | `src/site/metadata.ts`, `.env.example` |

Preuves (build de production local, `next start` port 3192, arrêté ensuite) : sitemap de 6 URLs sans le blog, `lastmod` 2026-12-08 (Accueil, Projets) et 2026-12-05 (CV), priorités 1 / 0.9 / 0.8 / 0.7 / 0.7 / 0.6 ; `noindex, follow` sur `/blog` et `/en/blog` ; JSON-LD parsé sur les 8 pages. Avec une API simulée (2 articles, forme des types de `src/lib/api.ts`) et des jetons de test : `/blog` indexable et présent au sitemap avec `/en/blog`, `lastmod` des articles = `updatedAt` ou `publishedAt`, balises `google-site-verification` et `msvalidate.01` émises ; build propre refait ensuite sans ces valeurs.

Reste ouvert : P1-1 à P1-4 et P1-7 (utilisateur), images OG par page (P1-6, fait le 2026-12-09, 6.10), P2-4, P2-5 (fait le 2026-12-09, 6.9), P3.


### 6.8 Lot 6 (validé le 2026-12-09, variantes A, mis en oeuvre en 6.9) : titles trop longs (QS-03) et IndexNow (P2-5)

**Mesure** (HTML de production du 2026-12-09, espace insécable compté pour 1). Les titles sont absolus (`title.absolute`), sans gabarit `| Jack0237` ; `og:title` et `twitter:title` sont identiques au title (même source, `dictionaries.ts`).

| Page | Title actuel | Long. | Proposition |
|---|---|---|---|
| `/` | Wilfried NGUEGUIM \| Dev full-stack & automatisation IA | 54 | inchangé |
| `/projects` | Projets de Wilfried NGUEGUIM : Relanceo et automatisations n8n | 62 | A : `Projets de Wilfried NGUEGUIM : Relanceo, automatisations n8n` (60) ; B : `Projets Wilfried NGUEGUIM : Relanceo et automatisations n8n` (59) |
| `/resume` | CV de Wilfried NGUEGUIM, développeur full-stack | 47 | inchangé |
| `/blog` | Blog de Jack0237 : automatisation n8n, IA et développement web | 62 | A : `Blog Jack0237 : automatisation n8n, IA et développement web` (59) ; B : `Blog de Jack0237 : automatisation n8n, IA et dev web` (52) |
| `/en`, `/en/projects`, `/en/resume`, `/en/blog` | | 56, 59, 46, 53 | inchangés |

Recommandation : A pour les deux (mot-clé « développement web » entier). Espace insécable avant « : » à conserver. Descriptions hors 120-160 : `/blog` 103 et `/en/blog` 87 (courtes, volontaire tant que le blog est vide, à étoffer au premier article) ; les autres sont dans la plage (122 à 160).

**IndexNow** (https://www.indexnow.org/documentation, https://www.indexnow.org/faq) :
- Clé : 8 à 128 caractères (a-z, A-Z, 0-9, tirets), générée par l'utilisateur ; fichier UTF-8 `public/<clé>.txt` à la racine, contenant la clé seule. `keyLocation` facultatif si le fichier est à la racine.
- Endpoint : `POST https://api.indexnow.org/indexnow` (ou `https://www.bing.com/indexnow`), un seul suffit, partagé entre moteurs (Bing, Yandex, Naver, Seznam, Yep). Google n'en fait pas partie : il se fie au sitemap.
- Corps : `Content-Type: application/json; charset=utf-8`, `{"host":"jack0237.com","key":"...","keyLocation":"https://jack0237.com/<clé>.txt","urlList":["https://jack0237.com/blog/ID", ...]}` (10 000 URL max, toutes sur l'hôte).
- Réponses : 200 reçu, 202 reçu (clé en cours de validation), 400 format, 403 clé invalide, 422 URL hors hôte ou clé non conforme, 429 trop de requêtes (lire `Retry-After`).
Règles :
1. Envoyer dans un seul POST : `/blog/<id>` et `/en/blog/<id>` de l'article, plus `/blog` et `/en/blog` (URL absolues `https://jack0237.com`).
2. Collection `blogs` seulement (pas projects, experiences, skills, certifications) ; actions create, update, delete (une suppression 404/410 est à soumettre, la doc le demande).
3. Ne pas pinguer si le secret est refusé, si la clé `INDEXNOW_KEY` est absente (no-op silencieux), hors production (`VERCEL_ENV` ou `NODE_ENV` différent de production), ni pour un brouillon non publié.
4. Ne pas renvoyer la même URL dans les 10 minutes sauf changement réel (la FAQ cite 5 et 10 minutes) : mémoire simple par URL.
5. Appel après `revalidateTag` / `revalidatePath`, jamais avant : le moteur doit voir la nouvelle page.
6. Ne jamais bloquer ni faire échouer la réponse : lancer sans `await` (ou `after()` de `next/server`), `AbortSignal.timeout(3000)`, tout `catch` journalisé sans la clé ; la réponse 200 de revalidation reste inchangée.
7. 429 : ne pas réessayer en boucle, journaliser et abandonner. Pas de ping pour les 404 de pages statiques ni au build.
8. Clé hors dépôt (variable d'environnement), seul le fichier `.txt` public (elle est publique par conception).

### 6.9 Mise en oeuvre du 2026-12-09 (`frontend-developer`, lot 6 partie A)

Décisions de l'utilisateur du 2026-12-09 : variantes A des titles ; clé IndexNow `b93a7a27a55724d8bd05496cf48025e1` générée par l'orchestrateur et validée. Deux écarts assumés à 6.8 : la clé est une **constante du code** (publique par conception, déjà servie en clair dans le `.txt`), pas une variable d'environnement (règle 8) ; **pas de mémoire anti-doublon** (règle 4) : une écriture de l'API = un ping, et une mémoire en fonction serverless ne survivrait pas d'une invocation à l'autre.

| Action | Mise en oeuvre | Fichiers |
|---|---|---|
| QS-03 | Titles FR : `Projets de Wilfried NGUEGUIM : Relanceo, automatisations n8n` (60), `Blog Jack0237 : automatisation n8n, IA et développement web` (59), espace insécable avant « : ». `og:title` et `twitter:title` suivent (même source). `CONTENT_UPDATED` de Projets et Blog passé au 2026-12-09. | `src/i18n/dictionaries.ts`, `src/lib/site.ts`, `docs/CONTENT.md` |
| P2-5 | Fichier clé `public/<clé>.txt` (32 octets, sans saut de ligne). Après `revalidateTag` / `revalidatePath`, collection `blogs` et `VERCEL_ENV === "production"` seulement : un POST vers `https://api.indexnow.org/indexnow` dans `after()` (part après l'envoi de la réponse, qui reste identique), `AbortSignal.timeout(3000)`, une ligne de journal `[indexnow]` (statut, nombre d'URL, jamais le corps ni la clé), aucun nouvel essai (429 compris). `urlList` : `/blog`, `/en/blog` et, si `id` est fourni, `/blog/<id>` ; **pas de `/en/blog/<id>`**, l'article a une URL unique (2.6), cette URL répond 404. Création, mise à jour et suppression pinguent toutes (la doc demande de soumettre les URL supprimées). | `src/lib/indexnow.ts`, `src/app/api/revalidate/route.ts`, `public/b93a7a27a55724d8bd05496cf48025e1.txt`, `.env.example` |

Preuves (build de production local, `next start` port 3197, arrêté ensuite ; `fetch` vers IndexNow intercepté par un préchargement, aucun appel réel) : `.txt` servi en 200 `text/plain; charset=UTF-8`, 32 octets ; sans `VERCEL_ENV`, revalidation `blogs` = 200 avec le même corps qu'avant et aucun appel IndexNow ; avec `VERCEL_ENV=production`, réponse 200 en 24 ms alors que l'appel simulé prend 500 ms, puis un POST avec le corps attendu ; `projects` ne pingue pas ; 401 et 400 inchangés.

À surveiller après le premier article publié : la ligne `[indexnow] 200` ou `202` dans les journaux Vercel de `/api/revalidate`, et la soumission dans Bing Webmaster Tools (rubrique IndexNow).

### 6.10 Mise en oeuvre du 2026-12-09 (`frontend-developer`, lot 6 partie B) : images de partage (P1-6, P3-3, AUDIT QF-01)

Décisions de l'utilisateur du 2026-12-09 : proposition du `design-director` validée (`docs/directions/og/planche.png`), « EDGD Conseil » retiré de l'image du CV ; textes alternatifs de `docs/CONTENT.md` §10 validés (CV EN modifié).

| Action | Mise en oeuvre | Fichiers |
|---|---|---|
| Pages | Chaque page sert sa propre image dans sa langue (`/og/og-<page>-<langue>.png`, 1200 x 630, `image/png`) et son `ogAlt`, mêmes valeurs pour `og:image*` et `twitter:image*` (URL, alt, largeur, hauteur, type). Accueil FR inchangé (même md5), Accueil EN avec l'aperçu Relanceo en anglais (QF-01). PNG de 56 à 75 Ko, rendus par `render.mjs --public`. | `src/site/metadata.ts`, `src/i18n/dictionaries.ts`, `public/og/`, `docs/directions/og/` |
| Article | `opengraph-image.tsx` + `generateImageMetadata` (une image, `alt` par article : modèle FR ou EN selon `postLocale`, titre coupé à 70 caractères sur un mot dans l'alt seulement). Gabarit des maquettes `og-article-*.png` ; titre coupé ici sur un mot avec « … » (mesure par les chasses de la police, `src/lib/font-metrics.ts`) plutôt que par `lineClamp`, qui coupe au milieu d'un mot et casse `text-wrap: balance` dans Satori. Espace insécable avant « : ; ! ? » en français. Couverture : https sur un hôte nommé (ni `localhost` ni IP), extension absente ou lisible, 4 s et 5 Mo au plus contrôlés en flux (lecture annulée au-delà, même sans `content-length`), 3 redirections au plus revérifiées à chaque saut, PNG, JPEG ou GIF reconnus aux octets de tête ; sinon (injoignable, http, WebP, AVIF, redirection refusée, erreur de rendu) gabarit sans couverture. L'alt annonce la couverture sur ces seuls contrôles d'URL, sans la télécharger (la page article n'attend pas la couverture). Article introuvable ou API en erreur : image générique `og-blog-fr.png` (cache 60 s). Route rendue à la demande (`force-dynamic`, lecture `no-store` de la couverture : le cache de données de Next lirait tout le corps avant la limite) et mise en cache par le CDN (`s-maxage=300, stale-while-revalidate=86400`) ; l'article est lu par le cache de données (tags `blogs`, `blog-<id>`). | `src/app/(fr)/blog/[id]/opengraph-image.tsx`, `src/lib/font-metrics.ts`, `src/fonts/og/` |
| Priorité | Next.js 16.3.6 (`resolve-metadata.js`, `mergeStaticMetadata`) n'applique le fichier que si `generateMetadata` du même segment ne déclare pas `openGraph.images` (ni `twitter.images`) : `shareImage` et ces deux clés sont supprimés de `page.tsx` ; `twitter:image` est complété depuis `og:image` par Next.js. JSON-LD `BlogPosting.image` : couverture, sinon `og-blog-<langue>.png` (l'URL de l'image générée porte un suffixe propre au build). | `src/app/(fr)/blog/[id]/page.tsx` |

Preuves (build de production local, `next start` port 3291, arrêté ensuite) : sur l'API réelle (vide), les 8 pages servent leur `og:image`, `og:image:alt`, `twitter:image` attendus et chaque PNG répond 200 `image/png` ; `/blog/<id inconnu>/opengraph-image-…/og` répond 200 `image/png`, octets identiques à `og-blog-fr.png`. Avec une API simulée (build dédié, forme de `src/lib/api.ts`) : articles FR et EN, avec et sans couverture, titre long, couverture WebP, 404 et http : balises et alt attendus, images 200 `image/png` de 52 à 88 Ko, ouvertes et contrôlées. Build propre refait ensuite sur l'API réelle.

À contrôler au premier article publié : l'aperçu dans le Post Inspector de LinkedIn et le validateur de cartes de X, et le format des couvertures fournies par le workflow n8n (une couverture WebP donne le gabarit sans couverture).

**Mise à jour d'un article déjà partagé (AUDIT L6R-05)** : l'URL de l'image (`…/opengraph-image-…/og?<hash du build>`) ne change pas quand le titre ou la couverture changent. Notre image se régénère (cache CDN de 300 s au plus), mais les réseaux gardent la copie qu'ils ont lue au premier partage. Pour la rafraîchir : LinkedIn Post Inspector (https://www.linkedin.com/post-inspector/, nouvelle inspection de l'URL de l'article), débogueur de partage de Facebook (https://developers.facebook.com/tools/debug/, « Récupérer à nouveau ») ; X n'a plus d'outil public et relit la carte de lui-même après quelques jours. Un fichier de couverture remplacé à URL identique n'apparaît dans notre image qu'à l'expiration du cache CDN.

