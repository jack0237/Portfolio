# CONTENT.md : textes publics du portfolio

Refonte 2 (direction « Produit clair »). Accueil réécrit par `content-writer` le 2026-12-05, d'après `docs/BRIEF.md` (section « Refonte 2 »), `docs/DESIGN.md` 5.1 et 5.5, `docs/SEO.md` 3, et les stacks relevées dans les dépôts (`relanceo`, `ad-studio`, `manga-recap`, `portfolio`) et le vault.

Périmètre de cette version : **Accueil uniquement** (lot 1), FR à `/` et EN à `/en`, contact compris (section `#contact`, pas de page `/contact`). La direction de septembre (« Expédition cinématique ») est retirée de l'Accueil : plus d'étiquettes « Étape 0X », de « Fig. 0X », de citations en italique serif, de carrousel, de compteurs ni d'onglet vertical.

Statut : **validé pour le lot 1 le 2026-12-05**, avec ces décisions de l'utilisateur :
- Phrase de valeur : **V3** (section 2.1), FR et EN.
- Relanceo : **aucune mention de gratuité** (ligne « Mention de la gratuité » sans objet).
- Flux : **gardé** parmi les 3 automatisations, présenté comme une réalisation (le projet est archivé). « Chaque matin » n'étant pas vérifié, on écrit « Le workflow lit… » / « The workflow reads… » et « Déclenchement planifié » / « Scheduled trigger ».
- Blog : le workflow publie bien via l'API du site (`POST https://api.jack0237.com/v1/blogs`, commit `0b228fb`) ; l'export JSON du vault est périmé.
- Favicon : encre (installé).

Conventions :
- `[À COMPLÉTER : ...]` = information que seul l'utilisateur peut donner. Rien n'est inventé à la place (ni chiffre, ni client, ni disponibilité).
- FR et EN sont **rédigés**, pas traduits mot à mot.
- Aucun tiret cadratin dans ce fichier (contrôle par `Grep` en fin de rédaction).
- Clés de traduction (`home.hero.value`...) : repères pour l'i18n, à ajuster par `frontend-developer`.
- Casse normale partout dans le contenu : aucune capitale décorative, aucune étiquette en monospace.

---

## 0. Métadonnées de l'Accueil

Longueurs vérifiées (title ≤ 60, description ≤ 160). Le nom est en tête (requête n° 1), « Jack0237 », « full-stack » et « n8n » sont dans les 120 premiers caractères de la description (`SEO.md` 3.2).

| Champ | FR (`/`) | EN (`/en`) |
|---|---|---|
| `title` (absolu, sans suffixe) | Wilfried NGUEGUIM \| Dev full-stack & automatisation IA (54) | Wilfried NGUEGUIM \| Full-stack & AI automation developer (56) |
| `description` (validée le 2026-12-08, `SEO.md` 6.3) | Wilfried NGUEGUIM (Jack0237), développeur full-stack et freelance n8n : sites, applis web et mobiles, automatisations IA. Relanceo en ligne, projets et contact. (160) | Wilfried NGUEGUIM (Jack0237), full-stack developer and n8n freelancer: websites, web and mobile apps, AI automations. Relanceo is live. Projects and contact. (157) |
| `og:title` | identique au `title` | identique au `title` |
| `og:description` | Dev full-stack et automatisation n8n / IA. Projets, services et blog. | Full-stack developer and n8n / AI automation. Projects, services and blog. |
| `og:image:alt` et `twitter:image:alt` (validé le 2026-12-09, §10) | Wilfried NGUEGUIM, dev full-stack et automatisation IA, à côté d'un aperçu du tableau de bord de Relanceo (exemple illustratif) | Wilfried NGUEGUIM, full-stack and AI automation developer, next to a preview of the Relanceo dashboard (illustrative example) |
| Fil d'Ariane (JSON-LD `BreadcrumbList`, premier maillon) | Accueil | Home |
| JSON-LD `jobTitle` | Développeur full-stack et automatisation IA | Full-stack and AI automation developer |

Variante de title avec pseudo (`SEO.md` 3.2) : `Wilfried NGUEGUIM (Jack0237), dev full-stack et IA` / `Wilfried NGUEGUIM (Jack0237), full-stack and AI dev`. Non retenue : le pseudo est déjà dans la description et l'en-tête.

Texte de l'image OG : à décider avec `visual-asset-curator` ; si elle porte du texte : « Wilfried NGUEGUIM · Dev full-stack & automatisation IA · jack0237.com » / « Wilfried NGUEGUIM · Full-stack & AI automation developer · jack0237.com ».

---

## 1. Composants globaux (texte de septembre, NON revu dans cette passe)

Cette section date de la direction « Expédition cinématique » et n'a pas été réécrite ici (hors périmètre « Accueil »). Elle contient encore des éléments abandonnés (indicateur « 01 / 06 », onglet vertical « Me contacter », signature en italique serif, interrupteur d'animations, étiquettes en capitales). À reprendre avant le lot des composants globaux ; ne pas l'appliquer telle quelle. Le lien « Contact » du menu mène à `/#contact`.

## 1. Composants globaux

### 1.1 Lien d'évitement (premier élément focusable)

| Clé | FR | EN |
|---|---|---|
| `global.skip` | Aller au contenu | Skip to content |

### 1.2 Navbar (`components/Navbar`)

| Clé | FR | EN | Notes |
|---|---|---|---|
| `nav.label` (`aria-label` du `<nav>`) | Navigation principale | Main navigation | |
| `nav.logo` (texte visible) | Jack0237 | Jack0237 | Affiché en capitales par le CSS, texte réel |
| `nav.logo.aria` | Jack0237, retour à l'accueil | Jack0237, back to home | |
| `nav.projects` | Projets | Projects | |
| `nav.resume` | CV | Resume | |
| `nav.blog` | Blog | Blog | |
| `nav.contact` | Contact | Contact | |
| `nav.step` (indicateur, `aria-hidden`) | 01 / 06 | 01 / 06 | Chiffres seuls, pas de traduction |
| `nav.menu.open` | Ouvrir le menu | Open menu | Bouton mobile |
| `nav.menu.close` | Fermer le menu | Close menu | |
| `nav.menu.dialog` (`aria-label` du menu mobile) | Menu | Menu | |

### 1.3 Sélecteur de langue

| Clé | FR | EN | Notes |
|---|---|---|---|
| `lang.group` (`aria-label` du groupe) | Langue du site | Site language | |
| Segment FR (texte visible) | FR | FR | `hreflang="fr"`, `lang="fr"` |
| Segment EN (texte visible) | EN | EN | `hreflang="en"`, `lang="en"` |
| `lang.fr.aria` | Version française | Version française | Toujours dans la langue cible, pour être compris par qui la cherche |
| `lang.en.aria` | English version | English version | idem |

Le segment actif porte `aria-current="true"`. Pas de drapeaux.

### 1.4 Onglet de contact vertical (desktop, `components/ContactTab`)

| Clé | FR | EN |
|---|---|---|
| `contactTab.label` | Me contacter | Contact me |

Cible du lien : page Contact / services, sinon `mailto:jasonngueguim@gmail.com` (e-mail validé le 2026-09-25). Téléphone fourni par l'utilisateur, **non affiché sur le site** (uniquement sur le CV, décision du 2026-09-25).

### 1.5 Footer (`components/Footer`)

| Clé | FR | EN | Notes |
|---|---|---|---|
| `footer.signature` (italique serif) | Jack0237 | Jack0237 | Voix personnelle |
| `footer.name` | Wilfried NGUEGUIM | Wilfried NGUEGUIM | |
| `footer.title` | Dev full-stack & automatisation IA | Full-stack & AI automation developer | |
| `footer.col.pages` | Pages | Pages | Étiquette mono |
| `footer.col.profiles` | Profils | Profiles | |
| `footer.col.contact` | Contact | Contact | |
| Liens Pages | Projets · CV · Blog · Contact | Projects · Resume · Blog · Contact | |
| Liens Profils (visible) | GitHub ↗ · LinkedIn ↗ · X ↗ | GitHub ↗ · LinkedIn ↗ · X ↗ | |
| Libellé accessible des liens externes | GitHub (nouvel onglet) | GitHub (opens in a new tab) | Même modèle pour LinkedIn et X |
| `footer.contact.value` | jasonngueguim@gmail.com | idem | Lien `mailto:`. Téléphone : voir 1.4 |
| `footer.cv` | Télécharger mon CV ↓ | Download my resume ↓ | Voir 2.6 pour le fichier |
| `footer.copyright` | © 2026 Wilfried NGUEGUIM | © 2026 Wilfried NGUEGUIM | Année générée au build |
| `footer.updated` | Mise à jour : [date du build] | Updated: [build date] | Date réelle générée au build, format `25 SEPT. 2026` / `25 SEP 2026` |
| `footer.top` (visible) | ↑ Haut | ↑ Top | |
| `footer.top.aria` | Revenir en haut de la page | Back to top of page | |

### 1.6 Interrupteur « Réduire les animations » (footer)

Composant `role="switch"` avec `aria-checked`. Le libellé ne change pas selon l'état, c'est l'état du switch qui est annoncé.

| Clé | FR | EN |
|---|---|---|
| `motion.label` | Réduire les animations | Reduce motion |
| `motion.hint` (texte d'aide, `aria-describedby`) | Par défaut, le site suit le réglage de votre appareil. | By default, the site follows your device setting. |
| `motion.system` (affiché si le système demande déjà moins de mouvement) | Votre appareil demande déjà moins d'animations. | Your device already asks for less motion. |


---

## 2. Page d'Accueil (DESIGN 5.1)

Ordre du DOM : Hero, Projets (`#projets`), Services, Stack, Blog, Contact (`#contact`). Un seul H1, un H2 par section, H3 pour les éléments (SEO 3.3). Aucune étiquette de section en monospace, aucun numéro.

### 2.1 Hero

| Élément | Balise | FR | EN |
|---|---|---|---|
| Disponibilité (`home.hero.availability`) | `p` 15 | Disponible en CDI et en freelance | Open to full-time roles and freelance work |
| Nom | **H1** | Wilfried NGUEGUIM | Wilfried NGUEGUIM |
| Métier | `p` (h3 visuel) | Dev full-stack & automatisation IA | Full-stack & AI automation developer |
| Phrase de valeur (`home.hero.value`) | `p` lead | voir variantes | voir variantes |
| CTA principal (vers `#projets`) | `a` | Voir mes projets | See my projects |
| CTA secondaire (vers `#contact`) | `a` | Me contacter | Contact me |
| Profils | `a` x 4 | GitHub, LinkedIn, X, jasonngueguim@gmail.com | idem |
| Libellé accessible des liens externes | | GitHub (nouvel onglet) | GitHub (opens in a new tab) |

Le hero ne répète pas « Jack0237 » (l'en-tête le porte). Pas de photo, pas de ville, pas d'heure : `[À COMPLÉTER : ville à afficher, ou aucune]` reste sans objet tant que le hero n'a pas de ligne de lieu (SEO Q3).

**Phrase de valeur : 3 variantes, recommandation en premier.** Ton direct, aucun chiffre ni résultat inventé. « Relanceo est en ligne » est un fait vérifiable (https://relanceo.cloud/).

**V1 (recommandée)**
- FR : « Je construis des applis web et mobiles, et des automatisations n8n et IA. Mon dernier produit, Relanceo, est en ligne. »
- EN : « I build web and mobile apps, and n8n and AI automations. My latest product, Relanceo, is live. »
- Pourquoi : c'est la formule de référence validée, elle place « applis web et mobiles », « n8n » et « IA » dans les 2 premières lignes, et la preuve (Relanceo en ligne) tient dans la phrase suivante. Environ 120 caractères.

**V2 (plus complète, nomme le métier de développeur)**
- FR : « Je conçois et développe des sites, des applis web et mobiles, et des automatisations n8n et IA. Mon dernier produit, Relanceo, est en ligne. »
- EN : « I design and develop websites, web and mobile apps, and n8n and AI automations. My latest product, Relanceo, is live. »
- Pourquoi : ajoute « sites » (mot-clé de la première offre de services). Un peu plus longue (3 lignes en bureau).

**V3 (angle problème : ce que ça évite, sans cible inventée)**
- FR : « Je développe des applis web et mobiles, et j'automatise les tâches répétitives avec n8n et l'IA. Mon dernier produit, Relanceo, est en ligne. »
- EN : « I develop web and mobile apps, and I automate repetitive tasks with n8n and AI. My latest product, Relanceo, is live. »
- Pourquoi : parle au client qui cherche un gain de temps plutôt qu'une techno. Perd un peu de netteté sur le profil « full-stack » : le métier reste porté par la ligne au-dessus.

Dans les trois cas, la phrase de la description (section 0) reste valable (elle ne la recopie pas).

### 2.2 Projets

| Élément | Balise | FR | EN |
|---|---|---|---|
| Titre de section | **H2** | Projets | Projects |
| Lien de section | `a` | Tous les projets | All projects |

#### Carte Relanceo

| Élément | Balise | FR | EN |
|---|---|---|---|
| Méta | `p` 15 | SaaS, en production | SaaS, live |
| Nom | **H3** | Relanceo | Relanceo |
| Sous-titre | `p` | Le suivi des factures et la relance des impayés, pour les TPE et les indépendants. | Invoice tracking and late-payment reminders for small businesses and freelancers. |
| Intertitre | `p` 15 / 600 | Le problème | The problem |
| Texte | `p` | Relancer un client qui tarde à payer prend du temps et finit souvent par passer à la trappe. Pour une TPE ou un indépendant, chaque retard pèse sur la trésorerie. | Chasing a client who pays late takes time, and it is easy to let it slide. For a small business or a freelancer, every late invoice weighs on cash flow. |
| Intertitre | `p` 15 / 600 | Ce que ça fait | What it does |
| Puce 1 | `li` | Suit chaque facture et envoie les relances par e-mail au bon moment, au nom de l'entreprise. | Tracks every invoice and sends email reminders at the right time, under the company's own name. |
| Puce 2 | `li` | Arrête les relances dès qu'une facture est marquée payée. | Stops reminders as soon as an invoice is marked as paid. |
| Puce 3 | `li` | Permet de travailler à plusieurs sur un même compte, avec invitations et rôles. | Lets a team share one account, with invitations and roles. |
| Intertitre | `p` 15 / 600 | Stack | Stack |
| Stack (texte) | `p` | React, TypeScript, Node.js, Fastify, PostgreSQL, Docker | idem |
| Bouton (secondaire, externe, `https://relanceo.cloud/`) | `a` | Voir Relanceo en ligne ↗ | See Relanceo live ↗ |
| Libellé accessible | | Voir Relanceo en ligne (nouvel onglet) | See Relanceo live (opens in a new tab) |
| `alt` de la capture | `img` | `[À COMPLÉTER selon la capture retenue]` Page d'accueil de relanceo.cloud : présentation du produit et bouton d'inscription. Si tableau de bord de démonstration : « Tableau de bord de Relanceo : liste des factures et état de leurs relances, avec des données de démonstration. » | idem en EN : « Home page of relanceo.cloud: product overview and sign-up button. » / « Relanceo dashboard: list of invoices and the status of their reminders, demo data. » |
| Légende | `figcaption` | relanceo.cloud, page d'accueil, capturée le `[date de capture]`. Avec compte de démonstration : « Données de démonstration » en plus. | relanceo.cloud, home page, captured on `[capture date]`. With a demo account: add "Demo data". |

Notes :
- Stack vérifiée dans le dépôt `relanceo` : frontend React 18 + TypeScript (Vite), backend Fastify 5 + `pg` (PostgreSQL) + Node >= 20, déploiement `docker-compose.prod.yml`.
- Les trois puces sont des fonctionnalités livrées. Aucun résultat chiffré (BRIEF) : pas de ligne « Résultats ». Plus de légende en italique ni de citation « mon premier produit ».
- Mention de la gratuité : `[À COMPLÉTER : dire que Relanceo est gratuit pendant le lancement, oui ou non]`.
- Le lien « Étude de cas » est supprimé (pas de fiche prévue au lot 1).

#### Automatisations n8n / IA

| Élément | Balise | FR | EN |
|---|---|---|---|
| Sous-titre de bloc | **H3** | Automatisations n8n / IA | n8n / AI automations |

Trois lignes à filets (grille 4/8) : à gauche nom (H4) et stack, à droite description puis ligne d'étapes (`<ol>` en ligne, flèche « → » `aria-hidden`, nom accessible repris de `diagramLabel`). Ad Studio n'est pas sur l'Accueil (page Projets, sans nom de client).

**Blog automatique**

| Élément | FR | EN |
|---|---|---|
| Nom (H4) | Blog automatique | Self-publishing blog |
| Stack | n8n, Gemini, Telegram, API du site | n8n, Gemini, Telegram, site API |
| Description | J'envoie un sujet à un bot Telegram. Gemini rédige l'article, le workflow l'enregistre dans la base du site, le blog l'affiche, et le bot me renvoie le lien. | I send a topic to a Telegram bot. Gemini writes the article, the workflow saves it to the site's database, the blog displays it, and the bot replies with the link. |
| Étapes | Telegram → Gemini → API → Lien | Telegram → Gemini → API → Link |
| `diagramLabel` | Message Telegram, rédaction par Gemini, enregistrement via l'API du site, envoi du lien de l'article. | Telegram message, article written by Gemini, saved through the site API, article link sent back. |
| Renvoi | Les articles de la section Blog, plus bas, arrivent par ce chemin. | The posts in the Blog section below come in this way. |

À signaler : l'export du workflow dans le vault (`30_Resources/Workflows/portfolio_blog_automator.json`) écrit encore dans Firestore, alors que le site lit l'API depuis le 2026-09-27. Texte rédigé pour la cible (API). `[À COMPLÉTER : le workflow n8n écrit-il déjà dans l'API api.jack0237.com ? Sinon retirer « API » et « base du site »]`.

**Recaps manga en vidéo**

| Élément | FR | EN |
|---|---|---|
| Nom (H4) | Recaps manga en vidéo | Manga recap videos |
| Stack | n8n, Gemini, ElevenLabs, FFmpeg, Python | idem |
| Description | J'envoie le titre d'un manga et un chapitre sur Telegram. Le workflow récupère les pages, fait écrire le script par Gemini, génère la voix off, puis monte une vidéo verticale sous-titrée qu'il me renvoie, prête pour TikTok. | I send a manga title and a chapter number on Telegram. The workflow fetches the pages, has Gemini write the script, generates the voice-over, then edits a subtitled vertical video and sends it back, ready for TikTok. |
| Étapes | Telegram → Pages → Gemini → Voix off → Montage → Vidéo | Telegram → Pages → Gemini → Voice-over → Editing → Video |
| `diagramLabel` | Message Telegram, récupération des pages, script écrit par Gemini, voix off, montage vidéo, envoi de la vidéo sur Telegram. | Telegram message, page retrieval, script written by Gemini, voice-over, video editing, video sent back on Telegram. |

Vérifié dans les exports du vault (`10_Projects/Manga Recap Pipeline/`) : Gemini, ElevenLabs, FFmpeg, Telegram, TikTok. « Whisper », présent dans la version de septembre, n'apparaît dans aucun export : retiré de la stack. Aucune capture de pages de manga (droits des éditeurs). Le projet existe aussi en application web (recap.siperizer.com) : sans objet ici, la carte décrit le workflow n8n.

**Pipeline éditorial Flux**

| Élément | FR | EN |
|---|---|---|
| Nom (H4) | Pipeline éditorial Flux | Flux editorial pipeline |
| Stack | n8n, Gemini, Telegram, PostgreSQL | idem |
| Description | Le workflow lit une sélection de flux RSS, écarte les doublons et fait rédiger un résumé court par Gemini. Chaque carte m'arrive sur Telegram avec deux boutons, publier ou rejeter : rien n'est publié sans validation humaine. | The workflow reads a set of RSS feeds, drops duplicates and has Gemini draft a short summary. Each card reaches me on Telegram with two buttons, publish or reject, so nothing goes live without a human check. |
| Contexte | Conçu pour Flux, un projet d'appli mobile de culture générale. | Built for Flux, a general-knowledge mobile app project. |
| Étapes | Chaque matin → RSS → Doublons → Gemini → Telegram → Publication | Every morning → RSS → Duplicates → Gemini → Telegram → Publication |
| `diagramLabel` | Déclenchement planifié, lecture des flux RSS, suppression des doublons, résumé par Gemini, validation sur Telegram, publication. | Scheduled trigger, RSS feeds read, duplicates removed, summary by Gemini, approval on Telegram, publication. |

Vérifié dans le vault (note de conversation du 2026-07-15) : ingestion RSS, résumé par Gemini (appel REST), modération par boutons Telegram, base PostgreSQL. « Fastify » retiré de la stack (non vérifié pour ce workflow) et « en cours de développement » retiré du contexte : le projet Flux est dans `40_Archives`. `[À COMPLÉTER : statut actuel de Flux, et accord pour le nommer publiquement (validé en septembre)]`. « Chaque matin » : le déclencheur horaire n'a pas été revérifié dans l'export (`[À COMPLÉTER : confirmer]`).

### 2.3 Services

| Élément | Balise | FR | EN |
|---|---|---|---|
| Titre | **H2** | Services | Services |
| Intro (une phrase) | `p` | Je prends des missions de développement web, mobile et d'automatisation, en CDI ou en freelance. | I take on web, mobile and automation work, as a full-time hire or as a freelancer. |
| Bouton secondaire (vers `#contact`) | `a` | Discuter d'une mission | Discuss a project |

Lignes (pas de carte, pas d'icône, pas de numéro) :

| H3 FR | Texte FR | H3 EN | Texte EN | Stack |
|---|---|---|---|---|
| Sites et applis web | Un site rapide ou une application métier sur mesure, en ligne et facile à faire évoluer, de la maquette au déploiement. | Websites and web apps | A fast website or a custom business app, live and easy to extend, from mockup to deployment. | React, Next.js, Node.js, PostgreSQL |
| Applis mobiles | Une appli iOS et Android à partir d'une seule base de code, reliée à votre back-office ou à votre API. | Mobile apps | One codebase for an iOS and Android app, connected to your back office or API. | React Native, Expo |
| Automatisations n8n / IA | Les tâches répétitives confiées à un workflow n8n, avec de l'IA quand elle apporte quelque chose et une validation humaine là où il en faut. | n8n / AI automations | Repetitive tasks handed over to an n8n workflow, with AI where it helps and a human check where one is needed. | n8n, Gemini, Claude, Telegram |

Aucun tarif, délai ni garantie (non fournis). La liste de stack des lignes est alignée sur la section 2.4 (Flutter retiré ici faute de projet vérifié).

### 2.4 Stack

| Élément | Balise | FR | EN |
|---|---|---|---|
| Titre | **H2** | Stack | Stack |
| Intro | `p` | Les outils derrière les projets de cette page. | The tools behind the projects on this page. |

`<dl>` à filets, texte seul, pas de logo, pas de barre de niveau. Relevé dans les dépôts : `relanceo`, `ad-studio` (React 18, TypeScript, Fastify 5, `pg`, Playwright, SDK Anthropic), `manga-recap` (React, TypeScript, Python), `portfolio` (Next.js 16, React 19, TypeScript). Le site s'appuie sur une API Fastify + PostgreSQL (`portfolio-api`) : **Firebase est retiré**.

| Groupe FR | Groupe EN | Outils |
|---|---|---|
| Front | Front end | React, Next.js, TypeScript |
| Back | Back end | Node.js, Fastify, PostgreSQL |
| Mobile | Mobile | React Native, Expo |
| Automatisation / IA | Automation / AI | n8n, API Gemini, API Claude |
| Infra | Infra | Docker, Traefik |

- Noms de marque non traduits, sauf « API Gemini » / « Gemini API » et « API Claude » / « Claude API ».
- Express et Flutter (listés en septembre) : non retrouvés dans les dépôts récents, retirés. `[À COMPLÉTER : garder Express, Flutter, Supabase s'ils ont servi dans un projet réel]`.
- « Mobile : React Native, Expo » repose sur les projets du vault (Mass Gain Tracker, Domilix), pas sur un dépôt relu ici.
- Traefik relevé dans la configuration du serveur (vault), pas dans un dépôt de projet.

### 2.5 Blog

| Élément | Balise | FR | EN |
|---|---|---|---|
| Titre | **H2** | Blog | Blog |
| Intro (facultative) | `p` | Articles sur l'automatisation, l'IA et le développement web. | Posts on automation, AI and web development. |
| Lien de section | `a` | Tout le blog | All posts |
| Titre d'article | **H3**, lien (`lang` de l'article) | titre de l'API, tel quel | idem |
| Méta | `p` 15 | [date] · [n] min de lecture | [date] · [n] min read |
| Langue (si différente de la page) | texte simple | en anglais | in French |
| Libellé accessible du lien | | Lire l'article : [titre] | Read the article: [title] |
| Vide ou erreur (un seul texte, ni guillemets ni italique) | `p` | Aucun article à afficher pour le moment. | No posts to show right now. |
| Lien dans l'état vide | `a` | Voir le blog | Go to the blog |

Pas d'image, pas de bouton « Lire » par ligne : le titre est le lien. Dates formatées dans la langue de la page. Les titres viennent de l'API et ne sont pas réécrits (question ouverte sur leur casse : BRIEF).

### 2.6 Contact (`#contact`, remplace la page `/contact`)

| Élément | Balise | FR | EN |
|---|---|---|---|
| Titre | **H2** | Parlons-en | Let's talk |
| Phrase | `p` | Vous recrutez, vous avez une mission ou un projet à lancer ? Écrivez-moi : il est utile d'indiquer le contexte, ce que vous attendez et l'échéance si elle existe. | Hiring, or have a project to start? Write to me: it helps to include the context, what you expect and the deadline if there is one. |
| Bouton principal (`mailto:jasonngueguim@gmail.com`) | `a` | M'écrire | Write to me |
| Adresse en clair (copiable) | `p` | jasonngueguim@gmail.com | idem |
| Bouton secondaire (`/CV-Wilfried-NGUEGUIM.pdf`) | `a download` | Télécharger mon CV | Download my resume |
| Libellé accessible du CV | | Télécharger mon CV (PDF) | Download my resume (PDF) |
| Profils | `a` | GitHub, LinkedIn, X | idem |

- Le téléphone n'apparaît pas (BRIEF).
- Pas de formulaire, pas de promesse de délai de réponse (non fourni).
- Fichier CV : `[À COMPLÉTER : le CV est-il à jour (actuel : RN_CV_NGUEGUIM_WILFRIED.pdf) ?]` et `[À COMPLÉTER : version anglaise du CV, oui ou non]`. Sans version anglaise, le bouton EN devient « Download my resume (in French) ».
- « Parlons-en » / « Let's talk » : titre court et visible (un H2 visible est requis par SEO 3.3), sans slogan.

---

## 3. Vérifications

- Recherche du tiret cadratin dans ce fichier : zéro occurrence (contrôle `Grep` en fin de rédaction).
- Aucun chiffre, client, témoignage ni résultat inventé. Le client d'Ad Studio n'est cité nulle part.
- Aucune URL interne, IP, identifiant ni secret. Seules URL publiques : relanceo.cloud, l'e-mail de contact validé, les profils.
- Mots-clés `SEO.md` placés : nom et pseudo (H1, title, description), « full-stack » et « n8n » (métier, phrase de valeur, services), « Relanceo », « relance », « factures », « TPE » (projets), noms d'outils (stack).
- Stacks vérifiées en lecture seule dans les dépôts et le vault (voir notes de chaque carte) ; deux points non prouvés restent signalés (déclencheur « chaque matin » de Flux, écriture du blog dans l'API).

---

## 4. Informations à demander à l'utilisateur (`[À COMPLÉTER]`)

1. **Phrase de valeur** : V1, V2 ou V3 (section 2.1).
2. **Capture de Relanceo** : tableau de bord avec compte de démonstration ou page publique, et date de capture (alt et légende).
3. **Gratuité de Relanceo** : la mentionner, oui ou non.
4. **Workflow du blog** : écrit-il maintenant dans l'API du site (sinon on retire « API » du texte) ?
5. **Flux** : statut actuel (archivé dans le vault) et accord pour le nommer ; déclencheur quotidien confirmé.
6. **Stack** : garder ou ajouter Express, Flutter, Supabase seulement s'ils ont servi dans un projet réel.
7. **CV** : fichier à jour, version anglaise.
8. **Ville** : afficher une ville ou non (SEO Q3), si le hero doit un jour porter une ligne de lieu.

Déjà réglés : contact par e-mail, disponibilité CDI et freelance, Relanceo sans résultat chiffré, compte X, 3 automatisations, Ad Studio sans nom de client.

## 5. Points pour les autres agents

- `frontend-developer` : retirer des dictionnaires `fig`, `voice`, `steps` (devient la ligne d'étapes `<ol>`), `signature`, `contactTab`, `motion`, les étiquettes « Étape 0X », le carrousel et ses compteurs, le lien « Étude de cas » ; ajouter `home.contact` (H2, phrase, `M'écrire`, adresse) comme section `#contact`.
- `design-director` : le H2 « Parlons-en » est visible ; l'intro de la section Services et la phrase de contact sont des phrases normales, sans italique.
- `seo-strategist` : la description (section 0) reprend « Relanceo est en ligne » ; `SEO.md` 3.2 et 3.3 mentionnent encore des scènes et des étiquettes mono, à aligner.
- `visual-asset-curator` : capture Relanceo 16:10 et fichier dédié 4:3 mobile, légende source + date.

---

## 6. Page Projets (lot 2, `/projets` et `/en/projects`)

Rédigé par `content-writer` le 2026-12-05 d'après `docs/BRIEF.md` (« Lot 2 Projets »), `docs/DESIGN.md` 8 et les sources listées en 6.9. Statut : **à valider par l'utilisateur**. Liste gérée dans le code (textes FR/EN versionnés). Aucun chiffre, client ni témoignage ; aucun lien interne.

### 6.1 Métadonnées

Longueurs vérifiées (title ≤ 60, description ≤ 160).

| Champ | FR | EN |
|---|---|---|
| `title` (absolu, validé le 2026-12-08, raccourci le 2026-12-09, `SEO.md` 6.8) | Projets de Wilfried NGUEGUIM : Relanceo, automatisations n8n (60) | Projects by Wilfried NGUEGUIM: Relanceo and n8n automations (59) |
| `description` | Les projets de Wilfried NGUEGUIM (Jack0237) : Relanceo en ligne, automatisations n8n et IA, apps web et mobiles, avec leur stack. (129) | Projects by Wilfried NGUEGUIM (Jack0237): Relanceo is live, n8n and AI automations, web and mobile apps, with their stack. (122) |
| `og:title` | identique au `title` | identique au `title` |
| `og:description` | Relanceo, automatisations n8n et IA, apps web et mobiles : ce que j'ai construit et avec quoi. | Relanceo, n8n and AI automations, web and mobile apps: what I built and with what. |
| `og:image:alt` et `twitter:image:alt` (validé le 2026-12-09, §10) | Projets de Wilfried NGUEGUIM : Relanceo, Manga Recap Studio, Mass Gain Tracker, Kibleo et Pacy Gaming Studio, avec leur statut | Wilfried NGUEGUIM's projects: Relanceo, Manga Recap Studio, Mass Gain Tracker, Kibleo and Pacy Gaming Studio, with status |

### 6.2 Bande jaune

| Élément | Balise | FR | EN |
|---|---|---|---|
| Titre de page | **H1** | Projets | Projects |
| Intro | `p` | Un SaaS en ligne, des automatisations qui tournent sur mes propres outils, et quelques applications à différents stades. Pour chacun : le problème, ce que ça fait, la stack. | A live SaaS, automations running on my own tools, and a few apps at different stages. For each one: the problem, what it does, the stack. |

### 6.3 Relanceo (composant `RelanceoCard`, chevauche la bande)

Textes identiques à la section 2.2 (carte Relanceo : méta, H3, sous-titre, problème, trois puces, stack, bouton `https://relanceo.cloud/`, libellé accessible). Aucune mention de gratuité (décision lot 1). Même capture que sur l'Accueil.

Paragraphe supplémentaire (optionnel, fait réel : l'isolation multi-organisations est un invariant de sécurité du produit, vault `30_Resources/Relanceo.md`) :

| FR | EN |
|---|---|
| Chaque entreprise ne voit que ses propres factures : les données sont isolées entre comptes, et un tableau de bord d'administration séparé permet de suspendre un compte. | Each company only sees its own invoices: data is isolated between accounts, and a separate admin dashboard can suspend an account. |

Variante sans ce paragraphe = carte de l'Accueil à l'identique (recommandé si l'on veut un seul composant sans option).

### 6.4 Automatisations n8n / IA (version détaillée)

| Élément | Balise | FR | EN |
|---|---|---|---|
| Titre de bloc | **H2** | Automatisations n8n / IA | n8n / AI automations |
| Intro | `p` | Des workflows et outils construits pour mes propres besoins ou pour un usage interne. Chacun décrit ce qui entre, ce qui se passe au milieu et ce qui sort. | Workflows and tools built for my own needs or for internal use. Each one describes what goes in, what happens in between and what comes out. |

(Une intro disant « une personne valide avant publication » a été écartée : fausse pour le blog, voir question 3.)

Cartes à lignes 4/8 (nom H3 et stack à gauche ; description, `<ol>` d'étapes, `diagramLabel` à droite). Les étapes et `diagramLabel` reprennent la section 2.2 sauf indication.

**Blog automatique** (H3 « Blog automatique » / « Self-publishing blog »)

| Élément | FR | EN |
|---|---|---|
| Stack | n8n, Gemini, Telegram, API du site | n8n, Gemini, Telegram, site API |
| Problème | Publier régulièrement demande de rédiger, mettre en forme et poster à la main. | Publishing regularly means writing, formatting and posting by hand. |
| Ce que ça fait | J'envoie un sujet à un bot Telegram. Gemini rédige l'article, le workflow l'enregistre via l'API du site, le blog l'affiche, et le bot me renvoie le lien. | I send a topic to a Telegram bot. Gemini writes the article, the workflow saves it through the site API, the blog displays it, and the bot replies with the link. |
| Détail | Le workflow publie en appelant la même API que celle qui alimente ce site. Les articles de la section Blog arrivent par ce chemin. | The workflow publishes by calling the same API that feeds this site. The posts in the Blog section come in this way. |
| Étapes | Telegram → Gemini → API → Lien | Telegram → Gemini → API → Link |

**Recaps manga en vidéo** (H3 « Recaps manga en vidéo » / « Manga recap videos »)

| Élément | FR | EN |
|---|---|---|
| Stack | n8n, Gemini, ElevenLabs, FFmpeg, Python | n8n, Gemini, ElevenLabs, FFmpeg, Python |
| Problème | Un recap vidéo demande de lire le chapitre, écrire un script, enregistrer une voix et monter l'image : plusieurs heures pour une seule vidéo. | A recap video means reading the chapter, writing a script, recording a voice and editing the footage: hours of work for a single video. |
| Ce que ça fait | J'envoie le titre d'un manga et un chapitre sur Telegram. Le workflow récupère les pages, fait écrire le script par Gemini, génère la voix off, puis monte une vidéo verticale sous-titrée qu'il me renvoie, prête pour TikTok. | I send a manga title and a chapter number on Telegram. The workflow fetches the pages, has Gemini write the script, generates the voice-over, then edits a subtitled vertical video and sends it back, ready for TikTok. |
| Détail | Le montage est fait par des scripts Python et FFmpeg appelés depuis le workflow. Une version web du même outil existe, voir « Autres projets ». | The editing is done by Python and FFmpeg scripts called from the workflow. A web version of the same tool exists, see "Other projects". |
| Étapes | Telegram → Pages → Gemini → Voix off → Montage → Vidéo | Telegram → Pages → Gemini → Voice-over → Editing → Video |

**Pipeline éditorial Flux** (H3 « Pipeline éditorial Flux » / « Flux editorial pipeline »)

| Élément | FR | EN |
|---|---|---|
| Stack | n8n, Gemini, Telegram, PostgreSQL | n8n, Gemini, Telegram, PostgreSQL |
| Problème | Alimenter une appli de culture générale en contenus courts demande de suivre beaucoup de sources et de trier. | Feeding a general-knowledge app with short content means following many sources and sorting through them. |
| Ce que ça fait | Le workflow lit une sélection de flux RSS, écarte les doublons et fait rédiger un résumé court par Gemini. Chaque carte m'arrive sur Telegram avec deux boutons, publier ou rejeter : rien n'est publié sans validation humaine. | The workflow reads a set of RSS feeds, drops duplicates and has Gemini draft a short summary. Each card reaches me on Telegram with two buttons, publish or reject, so nothing goes live without a human check. |
| Contexte | Conçu pour Flux, un projet d'appli mobile de culture générale (projet archivé, le workflow reste une réalisation). | Built for Flux, a general-knowledge mobile app project (archived; the workflow stays as a finished piece of work). |
| Étapes | Déclenchement planifié → RSS → Doublons → Gemini → Telegram → Publication | Scheduled trigger → RSS → Duplicates → Gemini → Telegram → Publication |

**Ad Studio** (nouveau, **sans nom de client**)

| Élément | FR | EN |
|---|---|---|
| Nom (H3) | Ad Studio | Ad Studio |
| Stack | React, Vite, TypeScript, Fastify, PostgreSQL, API Claude, Docker | React, Vite, TypeScript, Fastify, PostgreSQL, Claude API, Docker |
| Problème | Produire des visuels publicitaires fidèles à une charte graphique demande un graphiste, ou donne des résultats génériques avec les outils grand public. | Producing ad visuals that match a brand guide takes a designer, or gives generic results with mainstream tools. |
| Ce que ça fait | Application web interne qui compose des fiches publicitaires pour Facebook à partir d'une charte de marque : gabarits à mises en page variées, bibliothèque d'images de fond, aperçu dans le fil Facebook, export en PNG. | Internal web app that builds Facebook ad cards from a brand guide: templates with varied layouts, a library of background images, a preview in the Facebook feed, PNG export. |
| Détail | La mise en page suit des règles de design écrites ; l'IA est limitée à l'aide à la rédaction du texte, avec un plafond de dépense mensuel. | Layout follows written design rules; AI is limited to help with writing the copy, with a monthly spending cap. |
| Étapes | Charte → Gabarit → Texte → Aperçu → Export PNG | Brand guide → Template → Copy → Preview → PNG export |
| `diagramLabel` | Choix de la charte, d'un gabarit, rédaction du texte avec aide de l'IA, aperçu Facebook, export en image PNG. | Brand guide chosen, template picked, copy written with AI help, Facebook preview, PNG export. |

Note : Ad Studio n'est pas un workflow n8n. Il est rangé ici parce que le BRIEF le demande ; le titre de bloc dit « workflows et outils » (intro ci-dessus).

### 6.5 Autres projets

| Élément | Balise | FR | EN |
|---|---|---|---|
| Titre de bloc | **H2** | Autres projets | Other projects |
| Libellé du lien | `a` | Voir ↗ | View ↗ |

Chaque ligne : titre (H3, Bricolage 24), statut (pastille jaune), catégorie et tags (15, gris), 1 à 2 phrases. Aucune ligne n'a de lien public confirmé (voir 6.7) : **le lien « Voir ↗ » est absent partout** tant que l'utilisateur n'a pas répondu.

**Manga Recap Studio**

| Élément | FR | EN |
|---|---|---|
| Statut | En service, accès privé | In use, private access |
| Catégorie | Application web, vidéo | Web app, video |
| Texte | Version web du pipeline de recaps manga. On donne un titre et un chapitre, l'app écrit le script scène par scène avec Claude, on le corrige dans l'interface, puis elle génère la voix et monte une vidéo verticale avec sous-titres mot par mot. | Web version of the manga recap pipeline. You give a title and a chapter, the app writes the script scene by scene with Claude, you edit it in the interface, then it generates the voice and edits a vertical video with word-by-word subtitles. |
| Tags | Python, FastAPI, React, Tailwind, FFmpeg, ElevenLabs, Docker | Python, FastAPI, React, Tailwind, FFmpeg, ElevenLabs, Docker |

**Mass Gain Tracker**

| Élément | FR | EN |
|---|---|---|
| Statut | Test interne Google Play | Internal testing on Google Play |
| Catégorie | Application mobile (Android) | Mobile app (Android) |
| Texte | Application Android de suivi de prise de masse : objectifs de calories et de macros ajustés toutes les deux semaines selon le poids, idées de repas par créneau, dîners préparés le dimanche et rappels pour ne plus oublier de manger. | Android app for tracking a muscle-gain diet: calorie and macro targets adjusted every two weeks from body weight, meal ideas for each slot, Sunday batch-cooked dinners, and reminders so meals are not forgotten. |
| Tags | React Native, Expo, TypeScript, Fastify, PostgreSQL | React Native, Expo, TypeScript, Fastify, PostgreSQL |

**Kibleo**

| Élément | FR | EN |
|---|---|---|
| Statut | En production, pilote | Live, pilot phase |
| Catégorie | SaaS B2B | B2B SaaS |
| Texte | Outil de prospection pour trouver des TPE et PME à partir de l'annuaire officiel des entreprises françaises (SIRENE), avec filtres, fiche entreprise, listes, pipeline et relances. L'utilisateur contacte lui-même ses prospects : Kibleo n'envoie aucun e-mail à leur place. | Prospecting tool to find small and mid-sized French companies from the official business register (SIRENE), with filters, company pages, lists, a pipeline and follow-ups. Users contact prospects themselves: Kibleo sends no email on their behalf. |
| Tags | TypeScript, React, Fastify, PostgreSQL (PostGIS), Docker | TypeScript, React, Fastify, PostgreSQL (PostGIS), Docker |

**Pacy Gaming Studio**

| Élément | FR | EN |
|---|---|---|
| Statut | En développement | In development |
| Catégorie | Site vitrine | Showcase website |
| Texte | Site vitrine d'un studio de jeux vidéo : catalogue de jeux, fiches, actualités, compte utilisateur, en français et en anglais. Pas encore en ligne. | Showcase website for a video game studio: game catalogue, game pages, news, user accounts, in French and English. Not online yet. |
| Tags | Next.js, TypeScript, Tailwind, next-intl, Drizzle, SQLite | Next.js, TypeScript, Tailwind, next-intl, Drizzle, SQLite |

### 6.6 États (DESIGN 8)

| État | FR | EN |
|---|---|---|
| Vide (« Autres projets ») | Aucun autre projet publié pour le moment. | No other projects published yet. |
| Erreur | La liste des projets n'a pas pu être chargée. Réessayez plus tard. | The project list could not be loaded. Please try again later. |
| Lien d'erreur (`https://github.com/jack0237`) | Voir mes projets sur GitHub ↗ | See my projects on GitHub ↗ |
| Libellé accessible | Voir mes projets sur GitHub (nouvel onglet) | See my projects on GitHub (opens in a new tab) |

Note : l'erreur n'a de sens que si la liste vient d'une source distante ; la liste étant dans le code, ces états ne servent que si le développeur la charge autrement. Texte prêt si besoin.

### 6.7 Liens retenus et écartés

- **Retenu** : `https://relanceo.cloud/` (site public, noté comme tel dans le vault et le BRIEF).
- **Écartés** : recap.siperizer.com (HTTP 401, authentification basique confirmée par `visual-asset-curator` : pas public) ; lien d'inscription au test interne Google Play de Mass Gain (réservé aux testeurs) ; app.kibleo.com et kibleo.com (le vault ne dit pas explicitement que le site est public et ouvert) ; dépôts GitHub de Kibleo, Mass Gain, Ad Studio (privés) ; Pacy Gaming Studio (pas déployé).

### 6.8 Questions pour l'utilisateur

1. **Kibleo** : kibleo.com est-il public, peut-on le lier ? Dire « en production, pilote » est-il acceptable ? Le texte ne cite ni EDGD ni les clients pilotes : c'est volontaire, à confirmer.
2. **Pacy Gaming Studio** : est-ce un projet pour un client ou un tiers ? Peut-on publier le nom, et le site (non annoncé, local) peut-il être montré ? La ville (Yaoundé) n'est pas citée.
3. **Blog automatique** : l'article part-il sans relecture ? Si oui, c'est ce que dit le texte ; sinon préciser une étape de validation.
4. **Mass Gain Tracker** : accord pour le nommer en « test interne Google Play » alors que l'app est personnelle ? Le testeur (compte tiers) n'est pas cité.
5. **Ad Studio** : mention « usage interne » et « en ligne » exactes ? Le client n'est pas nommé. Le type d'entreprise (conseil) non plus.
6. **Manga Recap Studio** : le nom MangaDex et les titres de manga ne sont pas cités (droits). OK pour la mention « Claude » comme sur Kibleo ? La version n8n de l'Accueil dit « Gemini » : les deux outils diffèrent, le texte ne le masque pas.
7. **Relanceo** : garder le paragraphe optionnel sur l'isolation des comptes (6.3) ?
8. **Flux** : statut (archivé) et déclencheur planifié, toujours à confirmer (question 5 de la section 4).

### 6.9 Sources utilisées

Relanceo : `30_Resources/Relanceo.md`, section 2.2. Automatisations : section 2.2, `10_Projects/Manga Recap Pipeline`, archive Flux, repo `ad-studio` (README, SPEC, package.json), note de session Ad Studio. Manga Recap Studio : repo `manga-recap` (README, pyproject, frontend/package.json). Mass Gain : note vault et repo (README, package.json). Kibleo : note vault (journal jusqu'au 2026-11-25) et package.json des apps. Pacy Gaming Studio : note vault et package.json. Non ouverts : fichiers de secrets.

Complément (info `visual-asset-curator`, 2026-12-05) : Manga Recap Studio est « en service, accès privé », sans lien. Aucune capture pour Manga Recap Studio ni Mass Gain Tracker (lignes sans image). Captures disponibles : Pacy Gaming Studio (maquette locale, site non publié : légende « maquette locale, site non publié » / « local mockup, site not published ») et Kibleo (application, données fictives : légende « données fictives » / « sample data »).

---

## 7. Page CV (lot 3, `/resume` et `/en/resume`)

Rédigé par `content-writer` le 2026-12-05 d'après `docs/BRIEF.md` (« Lot 3 CV »), `docs/DESIGN.md` 8 (puce « CV + Certifications »), `docs/SEO.md`, l'ancien PDF (`pdftotext`, relu et recoupé) et la note vault `10_Projects/Candidatures/CV maître - brouillon.md` (réponses de l'utilisateur du 2026-11-02). Statut : **à valider par l'utilisateur**. Contenu géré dans le code (textes FR/EN versionnés). Les chiffres de l'ancien PDF (« coûts de déplacement -30 % », « engagement +20 % ») ne sont **pas repris** (invérifiables, et l'utilisateur les a déjà fait retirer du CV maître). Le téléphone n'apparaît pas sur la page.

### 7.1 Métadonnées

Longueurs vérifiées (title ≤ 60, description ≤ 160).

| Champ | FR (`/resume`) | EN (`/en/resume`) |
|---|---|---|
| `title` (absolu) | CV de Wilfried NGUEGUIM, développeur full-stack (47) | Wilfried NGUEGUIM resume, full-stack developer (46) |
| `description` | CV de Wilfried NGUEGUIM (Jack0237), développeur full-stack : expérience, formation et compétences en React, Node.js, React Native et n8n. (137) | Resume of Wilfried NGUEGUIM (Jack0237), full-stack developer: experience, education and skills in React, Node.js, React Native and n8n. (135) |
| `og:title` | identique au `title` | identique au `title` |
| `og:description` | Parcours, formation et compétences de Wilfried NGUEGUIM, dev full-stack. CV en PDF. | Experience, education and skills of Wilfried NGUEGUIM, full-stack developer. Resume as a PDF. |
| `og:image:alt` et `twitter:image:alt` (validé le 2026-12-09, §10) | CV de Wilfried NGUEGUIM, développeur full-stack, avec son expérience (alternance, Relanceo) et son master à Sup de Vinci | Resume of Wilfried NGUEGUIM, full-stack developer: work-study experience, Relanceo and a master's at Sup de Vinci |

### 7.2 Bande jaune

| Élément | Balise | FR | EN |
|---|---|---|---|
| Titre de page | **H1** | CV | Resume |
| Phrase | `p` | Développeur full-stack et automatisation : mon parcours, ma formation et mes compétences, avec le CV à télécharger. | Full-stack and automation developer: my experience, education and skills, with the resume to download. |
| Bouton primaire (`a download`) | `a` | Télécharger mon CV (PDF) | Download my resume (PDF) |
| Libellé accessible (texte visible + complément `sr-only`, WCAG 2.5.3) | | Télécharger mon CV (PDF), en français | Download my resume (PDF), in English |
| Fichier | | `/CV-Wilfried-NGUEGUIM.pdf` | `/Resume-Wilfried-NGUEGUIM-EN.pdf` |

Le H1 EN est « Resume » (le slug reste `/en/resume`). Le bouton « Télécharger mon CV » de l'Accueil (section 2.6) devra pointer vers le PDF de la langue de la page. **Pas de bio** (décision de l'utilisateur) : la page passe de la bande directement à Expérience. Plus aucune phrase de recherche d'alternance ou de poste.

### 7.3 Expérience

| Élément | Balise | FR | EN |
|---|---|---|---|
| Titre | **H2** | Expérience | Experience |

Lignes à filets : poste (600) et entreprise à gauche, dates à droite (`tabular-nums`), puces en dessous. Poste en H3.

**EDGD Conseil, alternance en cours**

| Élément | FR | EN |
|---|---|---|
| H3 | Développeur IT automatisation, alternance | IT automation developer, work-study |
| Entreprise | EDGD Conseil | EDGD Conseil |
| Dates | Depuis juillet 2025 | Since July 2025 |
| Puce 1 | Automatisation de processus avec n8n et Monday. | Process automation with n8n and Monday. |
| Puce 2 | Développement d'applications avec NestJS, React, Next.js, PostgreSQL et MySQL. | Application development with NestJS, React, Next.js, PostgreSQL and MySQL. |
| Puce 3 | Mise en production de ComparFacture, un comparateur de factures fournisseurs avec extraction par IA (Gemini), conteneurisé avec Docker et déployé par GitHub Actions. | Took ComparFacture live, a supplier-invoice comparison tool with AI extraction (Gemini), containerised with Docker and deployed through GitHub Actions. |
| Stack | NestJS, React, Next.js, PostgreSQL, MySQL, Docker, GitHub, n8n, Monday | NestJS, React, Next.js, PostgreSQL, MySQL, Docker, GitHub, n8n, Monday |

Sources : réponse de l'utilisateur (nom, début, stack) et CV maître du vault + `30_Resources/ComparFacture.md` (projet du dépôt d'organisation EDGD, mis en production et déployé par CI/CD). Le client final de ComparFacture n'est pas cité. Le rythme 3 semaines / 1 semaine n'est pas affiché.

**Produits et automatisations** (H3 commun, deux lignes, liens internes)

| Élément | FR | EN |
|---|---|---|
| H3 | Produits et automatisations | Products and automations |
| Relanceo (dates : « Depuis septembre 2026 » / « Since September 2026 ») | Relanceo, SaaS de suivi de factures et de relance des impayés pour TPE et indépendants, en ligne sur relanceo.cloud. Conception, développement et déploiement. Stack : React, TypeScript, Node.js, Fastify, PostgreSQL, Docker. | Relanceo, an invoice-tracking and late-payment reminder SaaS for small businesses and freelancers, live at relanceo.cloud. Design, development and deployment. Stack: React, TypeScript, Node.js, Fastify, PostgreSQL, Docker. |
| Automatisations n8n (sans date) | Automatisations n8n et IA pour mes propres outils : publication de blog, recaps manga en vidéo, pipeline éditorial. Stack : n8n, Gemini, Telegram, FFmpeg, Python. | n8n and AI automations for my own tools: blog publishing, manga recap videos, an editorial pipeline. Stack: n8n, Gemini, Telegram, FFmpeg, Python. |
| Lien | Voir tous les projets | See all projects |

**SKLF Group, stage, développeur d'application mobile**

| Élément | FR | EN |
|---|---|---|
| H3 | Développeur d'application mobile, stage | Mobile app developer, internship |
| Entreprise | SKLF Group | SKLF Group |
| Dates | Avril 2024 à juillet 2024 | April 2024 to July 2024 |
| Puce 1 | Conception et développement d'une application mobile de covoiturage avec React Native. | Designed and built a carpooling mobile app with React Native. |
| Puce 2 | Intégration de services via une API REST entre l'application et le serveur. | Integrated services through a REST API between the app and the server. |
| Puce 3 | Animation de formations à la création et à la gestion de sites WordPress. | Ran training sessions on building and managing WordPress websites. |
| Stack | React Native, API REST, WordPress, Git, GitHub, Postman, Figma | React Native, REST API, WordPress, Git, GitHub, Postman, Figma |

**SKLF Group, stage, développeur web**

| Élément | FR | EN |
|---|---|---|
| H3 | Développeur web, stage | Web developer, internship |
| Entreprise | SKLF Group | SKLF Group |
| Dates | Juillet 2023 à septembre 2023 | July 2023 to September 2023 |
| Puce 1 | Conception et développement d'une application web de préparation aux concours. | Designed and built a web app for exam preparation. |
| Puce 2 | Rédaction des spécifications fonctionnelles et techniques. | Wrote the functional and technical specifications. |
| Puce 3 | Développement, avec l'équipe, du back end d'un micro-service de gestion des cours. | Built, with the team, the back end of a course-management microservice. |
| Stack | Angular, Spring Boot, MySQL, Git, GitHub, Figma | Angular, Spring Boot, MySQL, Git, GitHub, Figma |

Les stacks de stage restent fidèles à ce qui a été utilisé (Angular et Spring Boot y figurent) ; seule la liste de Compétences est recentrée sur l'écosystème JS. Écartés de l'ancien PDF : « -30 % » et « +20 % », « facilitant une réduction des délais », la rubrique « Projets et réalisations » (projets d'études anciens).

### 7.4 Formation (non prévue par DESIGN 8, à signaler à `frontend-developer` et `ui-designer`)

H2 « Formation » / « Education » **entre Expérience et Compétences**, même composant en lignes à filets (diplôme et école à gauche, dates à droite), sans puces. La ligne CESI est retirée (diplôme non obtenu).

| Diplôme et école FR | Dates FR | Diplôme et école EN | Dates EN |
|---|---|---|---|
| Master Développement Full stack, Sup de Vinci, Nantes (alternance) | Depuis septembre 2025 | Master's in Full-stack Development, Sup de Vinci, Nantes (work-study) | Since September 2025 |
| Licence en informatique, Institut Universitaire Saint Jean, Yaoundé (Cameroun) | Septembre 2021 à juillet 2024 | Bachelor's in Computer Science, Institut Universitaire Saint Jean, Yaoundé (Cameroon) | September 2021 to July 2024 |

### 7.5 Compétences

| Élément | Balise | FR | EN |
|---|---|---|---|
| Titre | **H2** | Compétences | Skills |

`<dl>` sur papier, texte seul, pas de niveaux, chaque outil une seule fois. Recentrée sur l'écosystème JS, alignée sur la Stack de l'Accueil (2.4). Retirés : Java, Spring Boot, Angular, MongoDB, GitLab, Jira, UML, Agile Scrum, Clean Architecture (stages et études seulement). Python est gardé (Manga Recap, récent).

| Libellé FR | Libellé EN | Valeurs |
|---|---|---|
| Langages | Languages | TypeScript, JavaScript, Python |
| Front | Front end | React, Next.js |
| Mobile | Mobile | React Native, Expo |
| Back | Back end | Node.js, NestJS, Fastify, API REST |
| Bases de données | Databases | PostgreSQL, MySQL |
| Automatisation / IA | Automation / AI | n8n, Monday, API Gemini, API Claude |
| Infra et outils | Infra and tools | Docker, Traefik, Git, GitHub, GitHub Actions, CI/CD |
| Langues | Spoken languages | Français et anglais : langues maternelles | French and English: native |

« Spoken languages » évite la confusion avec « Languages » (programmation).

### 7.6 Lien GitHub

| Élément | FR | EN |
|---|---|---|
| Lien (`https://github.com/jack0237`) | Mon activité sur GitHub ↗ | My activity on GitHub ↗ |
| Libellé accessible | Mon activité sur GitHub (nouvel onglet) | My activity on GitHub (opens in a new tab) |

### 7.7 Certifications et états

- **Certifications** : section **absente du DOM** tant qu'il n'y en a aucune. `/certifications` redirige vers `/resume` (BRIEF). Si une certification arrive : H2 « Certifications », titre, organisme, date, pastille « en cours » / « in progress ».
- **Pas d'état vide ni d'erreur** : le contenu est dans le code.

### 7.8 Questions pour l'utilisateur

Réponses reçues le 2026-12-05 et intégrées (EDGD, juillet 2025, CESI retiré, langues, bio supprimée, compétences JS, rubrique Produits, noms de PDF). Restent :
1. **Formation** : ajout validé par défaut (7.4). Contre-ordre possible.
2. **Python** gardé dans Langages (Manga Recap, récent) : à retirer si vous voulez un CV 100 % JS.
3. **ComparFacture** nommé dans la puce EDGD (client final non cité) : OK pour le nommer ?
4. **Titre du PDF** : le PDF doit suivre cette page (pas de bio, pas de téléphone sur la page ; téléphone seulement dans le PDF).

### 7.9 Contrôle

Recherche du tiret cadratin sur 7.1 à 7.8 : zéro occurrence. Plus aucun marqueur `[À COMPLÉTER]` ni `[À CONFIRMER]` dans la §7.

---

## 8. Blog et article (lot 4, `/blog`, `/en/blog` et `/blog/[id]`)

Rédigé par `content-writer` le 2026-12-05 d'après `docs/BRIEF.md` (« Refonte 2 », décision « blog sans relecture »), `docs/DESIGN.md` 8 (puces « Blog » et « Article »), `docs/SEO.md` 2.6 et 3, la §2.5 de ce fichier, le code actuel (`src/app/(fr)/blog/`, `src/components/Blog/`, `src/lib/api.ts`, `src/site/metadata.ts`, `src/i18n/dictionaries.ts`) et le vault (`30_Resources/Workflows/portfolio_blog_automator.json`, `30_Resources/Portfolio Blog Automation Setup.md`). Statut : **à valider par l'utilisateur**. L'API blog est vide (`/v1/blogs` renvoie 0 article le 2026-12-05) : aucun texte ci-dessous ne suppose qu'un article existe. Aucun chiffre, aucun lien interne.

### 8.1 Métadonnées de la liste

Longueurs vérifiées (title ≤ 60, description ≤ 160). Le title de `SEO.md` 3 est conservé, il est déjà dans `src/site/metadata.ts`.

| Champ | FR (`/blog`) | EN (`/en/blog`) |
|---|---|---|
| `title` (absolu, validé le 2026-12-08, raccourci le 2026-12-09, `SEO.md` 6.8) | Blog Jack0237 : automatisation n8n, IA et développement web (59) | Jack0237 blog: n8n automation, AI and web development (53) |
| `description` (validée le 2026-12-08, `SEO.md` 6.3) | Blog de Jack0237 (Wilfried NGUEGUIM) : articles sur l'automatisation n8n, l'IA et le développement web. (103) | Jack0237 blog by Wilfried NGUEGUIM: articles on n8n automation, AI and web development. (87) |
| `og:title` | identique au `title` | identique au `title` |
| `og:description` | Articles sur l'automatisation, l'IA et le développement web, publiés par un workflow n8n. | Articles on automation, AI and web development, published by an n8n workflow. |
| `og:image:alt` et `twitter:image:alt` (validé le 2026-12-09, §10) | Blog Jack0237 : automatisation n8n, IA et développement web, avec la chaîne de publication Telegram, Gemini, API, lien | Jack0237 blog on n8n automation, AI and web development, with the publishing chain Telegram, Gemini, API, link |
| `robots` | `noindex, follow` tant qu'aucun article n'est publié (décision du 2026-12-08), indexable ensuite | idem |

Mise à jour du 2026-12-08 : la mention « rédigés avec Gemini et publiés par n8n » est retirée de la description (texte de `SEO.md` 6.3 validé par l'utilisateur) ; elle reste dans la bande de la page et dans l'`og:description`.

### 8.2 Bande jaune de la liste

| Élément | Balise | FR | EN |
|---|---|---|---|
| Titre de page | **H1** | Blog | Blog |
| Intro | `p` | Des articles sur l'automatisation, l'IA et le développement web. Je donne un sujet à un bot, Gemini rédige, je lis l'aperçu et je valide, puis un workflow n8n publie. | Articles on automation, AI and web development. I give a topic to a bot, Gemini writes it, I read the preview and approve it, then an n8n workflow publishes it. |

Même mécanisme que la carte « Blog automatique » de la page Projets (§6.4) : pas de contradiction. Si l'API reste vide, la bande décrit quand même le fonctionnement, ce qui reste vrai.

### 8.3 Lignes de la liste

Même ligne que l'Accueil (§2.5), pour **tous** les articles (pas de limite à 3). Seul changement : le titre est un `h2` sous le H1 de la page (et non un `h3`), affiché comme sur l'Accueil.

| Élément | Balise | FR | EN |
|---|---|---|---|
| Titre d'article | **H2**, lien (`lang` de l'article) | titre de l'API, tel quel | idem |
| Date | `time` (`dateTime` ISO) | [date] | [date] |
| Méta | `p` 15 | [n] min de lecture | [n] min read |
| Langue (si différente de la page) | texte simple | en anglais | in French |
| Libellé accessible du lien | `aria-label` | Lire l'article : [titre] | Read the article: [title] |

Formats : voir §2.5 (`Intl.DateTimeFormat`, `fr-FR` / `en-GB`, jour numérique, mois court). Sans date ISO exploitable, la chaîne `date` de l'API s'affiche telle quelle (« 26 MAY 2026 »). Pas de tags, pas d'« eyebrow » (« NEURAL / LOGS »), pas d'extrait : ils viennent du style cyberpunk de l'ancien workflow et ne sont pas dans la maquette.

### 8.4 États de la liste

| État | FR | EN |
|---|---|---|
| Vide (une ligne à filets, ni guillemets ni italique) | Aucun article publié pour le moment. | No posts published yet. |
| Erreur de l'API | La liste des articles n'a pas pu être chargée. Réessayez plus tard. | The post list could not be loaded. Please try again later. |
| Lien de l'erreur | Retour à l'accueil | Back to home |

Le code actuel dit « No articles published yet. » en EN : aligné ici sur « posts » (comme §2.5). **Réalité du code** : `readList` renvoie une liste vide au build et en dev, et **relève l'erreur** en régénération ISR (la page déjà en cache continue d'être servie). Il n'y a donc **pas d'état d'erreur distinct** tant qu'une version en cache existe ; sans cache, c'est une erreur 500 de Next. Le texte d'erreur ne sert que si `frontend-developer` ajoute un `error.tsx` ou distingue « vide » et « en panne ». Dans le doute, l'état vide ci-dessus s'affiche aussi quand l'API est en panne au build : il reste vrai dans les deux cas (« pour le moment »).

### 8.5 Article

Page `/blog/[id]`, `lang` posé sur `<article>` (langue de l'article). Le cadre de la page (en-tête, pied) est celui du groupe `(fr)` aujourd'hui (voir 8.8, question 4).

| Élément | Balise | FR | EN |
|---|---|---|---|
| Lien de retour (dans la bande jaune) | `a`, flèche `aria-hidden` | ← Tout le blog | ← All posts |
| Titre | **H1** | titre de l'article (API) | idem |
| Date | `time` | [date] | [date] |
| Durée | texte | [n] min de lecture | [n] min read |
| Langue de l'article (si différente du cadre) | texte | en anglais | in French |
| Séparateur de la méta | texte | · | · |
| Libellé accessible du lien de retour | `aria-label` | Retour à la liste du blog | Back to the blog list |

Méta sur une ligne (exemple de forme) : « 5 déc. 2026 · 5 min de lecture · en anglais » (éléments absents omis ; pas d'« eyebrow » ni de « TAG: »). Anciens libellés du composant (« Back to Logs », « PUBLISHED: », « READ TIME: ») : à supprimer.

**Fin d'article** (minimum utile, un seul bloc après le corps, filet au-dessus) :

| Élément | Balise | FR | EN |
|---|---|---|---|
| Note de production | `p` 15 gris | Cet article a été rédigé par Gemini à partir d'un sujet que j'ai donné, puis publié par un workflow après ma validation. | This article was written by Gemini from a topic I gave, then published by a workflow once I approved it. |
| Lien de retour | `a` | ← Tout le blog | ← All posts |
| Lien vers le procédé | `a` | Voir comment fonctionne le blog automatique | See how the self-publishing blog works |

Le lien du procédé mène à `/projets` (FR) ou `/en/projects` (EN), section « Blog automatique » (§6.4) ; l'ancre exacte dépend de `frontend-developer`. Pas de partage (aucun bouton social à justifier), pas de formulaire de contact, pas de « n'hésitez pas ». Les tags (`#NEURAL`, `#WEB3`) ne sont pas affichés : voir question 6.

#### 8.5 bis Colonne de droite de l'article (2026-12-14, demande de l'utilisateur)

Au bureau (1100 px et plus), une colonne de 300 px à droite du texte, collée en haut de la fenêtre au défilement. Sur mobile et tablette, elle passe sous la fin d'article, sans le sommaire. Libellés dans la langue du cadre ; intertitres, thèmes et titres d'articles dans la langue de leur article.

| Bloc | FR | EN | Contenu |
|---|---|---|---|
| Nom de la colonne (`aria-label`) | Autour de l'article | About this article | |
| Sommaire (bureau seulement, à partir de 2 intertitres) | Sommaire | Contents | Les h2 du corps, liens d'ancre ; la section en cours est marquée par un filet jaune (`aria-current="location"`) |
| Thèmes | Thèmes | Topics | Les tags de l'article en pastilles jaunes, sans lien |
| Partage | Partager | Share | LinkedIn ↗, X ↗ (nouvel onglet), bouton « Copier le lien » / « Copy link », qui affiche « Lien copié » / « Link copied » deux secondes |
| Autres articles | Autres articles | More articles | Les 3 derniers articles sauf celui qu'on lit : titre (lien) et date |

### 8.6 Article introuvable (vraie 404)

Le code appelle `notFound()` dans `[id]/page.tsx` (identifiant inconnu ou au mauvais format, voir `ID_PATTERN` dans `api.ts`) ; la `generateMetadata` renvoie `title: "404"` et `noindex`. Il affiche aujourd'hui la 404 générique du groupe (`NotFoundPage`), refaite au lot 5.

| Élément | FR | EN |
|---|---|---|
| `title` (aujourd'hui) | 404 \| Page introuvable | 404 \| Page not found |
| H1 | Page introuvable | Page not found |
| Phrase | Cette page n'existe pas, ou plus. | This page does not exist, or no longer does. |
| Bouton | Retour à l'accueil | Back to home |
| **Variante spécifique à l'article** (si le lot 5 le permet) H1 | Article introuvable | Post not found |
| Variante, phrase | Cet article n'existe pas, ou plus. Les articles publiés sont dans la liste du blog. | This post does not exist, or no longer does. Published posts are in the blog list. |
| Variante, lien | Voir tout le blog | See all posts |

Recommandation : garder la 404 générique (une seule page à maintenir, lot 5) ; la variante n'apporte qu'un lien vers la liste, utile surtout si un lien Telegram est cassé. Si l'API est en panne (et non « inconnu »), `getBlogPost` lève une exception : 500, pas de fausse 404 (voir 8.4).

### 8.7 Réponses aux questions ouvertes d'instruction

**(a) Langue et casse des articles du workflow.** Source : `30_Resources/Workflows/portfolio_blog_automator.json` et `30_Resources/Portfolio Blog Automation Setup.md`.
- Casse : confirmée. Le prompt impose `"title": "TITRE ACCROCHEUR EN MAJUSCULES"`, `readTime` au format `"05 MIN READ"` et des tags `#NEURAL`, `#WEB3`. Les titres arrivent donc en capitales, tels quels, avec l'« eyebrow » (`NEURAL / LOGS`). Le code ne les réécrit pas (§2.5).
- Langue : **non déterminée par le workflow**. Le prompt système est en français (« Tu es un Creative Developer cyberpunk nommé Jack »), le jargon en anglais, l'exemple de sujet de la note de setup en français, et **aucun champ `lang` n'est envoyé** (le JSON n'écrit que `title`, `eyebrow`, `content`, `tags`, `readTime`, `date`, `image`). La langue de sortie suit donc le sujet donné au bot. L'affirmation de `SEO.md` 2.6 (« en anglais aujourd'hui ») vient de l'ancien article de test, pas d'une règle. Conséquence dans le code : `lang` absent est traité comme `en` (`BlogPost.js`, `BlogSection.tsx`), donc un article rédigé en français serait étiqueté « en anglais » et aurait `lang="en"`.
- Recommandation : que le workflow écrive `lang` et un titre en casse normale (prompt à modifier, hors de ma portée), ou que le site détecte la langue. Tant que ce n'est pas fait, le badge de langue peut être faux.

**(b) Dire que le blog est publié sans relecture.** *Mise à jour du 2026-12-12 : le workflow demande désormais une validation sur Telegram (boutons Publier / Refuser) avant toute publication ; les textes de la bande, de la note de fin d'article et des cartes Projets le disent.* Oui, une fois, sobrement : la page Projets le dit déjà (carte « Blog automatique », §6.4, décision du BRIEF), donc la liste et l'article ne doivent pas dire moins. Retenu : une phrase dans la bande de la liste (8.2) et une note de 15 px en fin d'article (8.5), parce qu'un article ouvert depuis un lien direct ne passe jamais par la liste. Pas de bandeau, pas d'avertissement en tête d'article.

**(c) L'export du workflow écrit-il encore dans Firestore ?** **Confirmé.** Le nœud `Firestore Create` (`n8n-nodes-base.googleFirebase`, `operation: create`, `collection: blogs`, `documentId: Date.now()`) écrit dans Firestore ; il n'y a aucun appel à `api.jack0237.com`. Le fichier du vault est donc périmé ou antérieur à la migration (Firebase abandonné le 2026-09-27, BRIEF) ; le texte du site (« l'enregistre via l'API du site ») décrit le workflow réellement déployé, que je n'ai pas pu lire. Autres écarts de l'export : `date` en anglais majuscules (« 26 MAY 2026 »), `image` fixé à `blogImg1`, pas de `publishedAt` (le site retombe sur l'identifiant `Date.now()`). Rien n'a été modifié.

### 8.8 Questions pour l'utilisateur

1. **Style des titres** : accepter les titres en capitales tels que le workflow les écrit, ou modifier le prompt n8n (casse normale, `lang`) ? Reco : modifier le prompt avant le premier article public, sans quoi la liste affichera des capitales criardes et un badge de langue peut-être faux.
2. **Mention « sans relecture »** dans l'intro de la liste, la description et la fin d'article : OK ? Reco : oui, c'est la décision du BRIEF et la page Projets le dit déjà. Alternative : le retirer de la description (garder la version du code).
3. **Langue des articles** : voulez-vous les écrire en français, en anglais, ou les deux ? Reco : une langue par article, `lang` écrit par le workflow, une seule URL (`SEO.md` 2.6).
4. **Cadre de la page article** : `/blog/[id]` étant une URL unique sous le groupe `(fr)`, un lecteur venu de `/en/blog` voit un cadre français. Reco : cadre dans la langue du site d'où il vient si possible (sinon cadre FR, accepté tant que le blog est vide).
5. **Workflow n8n** : voulez-vous que je prépare la mise à jour de l'export du vault (écriture via l'API, `lang`, `publishedAt`, titre en casse normale) ? Reco : oui, avant toute publication.
6. **Tags et « eyebrow »** : non affichés (style de l'ancien blog). Reco : ne pas les afficher ; ils restent dans le JSON-LD (`keywords`).
7. **404 d'article** : générique (reco) ou spécifique avec lien vers la liste ?

### 8.9 Contrôle

Recherche du tiret cadratin sur 8.1 à 8.8 : zéro occurrence. Aucun marqueur `[À COMPLÉTER]` dans la §8.

---

## 9. Popup de contact (2026-12-06)

Source : `docs/BRIEF.md` (« Popup de contact, décisions du 2026-12-06 »), `docs/DESIGN.md` 5 (« Popup de contact »). Vocabulaire repris du site : vouvoiement (« Vous recrutez... », « Écrivez-moi »), première personne (« je »), libellés « Me contacter » et « M'écrire », « Fermer » au singulier neutre. Aucun tiret cadratin, aucun délai chiffré, aucun numéro de téléphone. Le composant dessine les textes ; les clés sont proposées sous `contactDialog.*`.

### 9.1 Structure

| Clé | FR | EN | Notes |
|---|---|---|---|
| `contactDialog.title` (h2, `aria-labelledby`) | Écrivez-moi | Send me a message | Même registre que « Parlons-en » / « M'écrire », sans reprendre ce titre (la section Contact reste visible derrière). |
| `contactDialog.intro` (une phrase, gris) | Vous recrutez ou vous avez un projet ? Je lis chaque message et je réponds par e-mail. | Hiring, or got a project in mind? I read every message and reply by email. | Pas de délai promis (voir question 1). Le contexte utile est déjà demandé dans la section Contact de l'Accueil, pas répété ici. |
| `contactDialog.close` (texte masqué du bouton croix) | Fermer | Close | Visible aux lecteurs d'écran seulement ; l'icône croix est `aria-hidden`. |
| `contactDialog.closeAria` (`aria-label`, seulement si le texte masqué n'est pas utilisé) | Fermer la fenêtre de contact | Close the contact window | Facultatif : préférer le texte masqué `contactDialog.close` ; ne pas poser les deux. |
| `contactDialog.formAria` (`aria-label` du `<form>`) | Formulaire de contact | Contact form | Utile car le titre sert déjà de nom au `<dialog>`. |

### 9.2 Champs

| Clé | FR | EN | Notes |
|---|---|---|---|
| `contactDialog.name.label` | Nom | Name | `autocomplete="name"`. |
| `contactDialog.email.label` | E-mail | Email | Cohérent avec « Profils et e-mail » du site (FR « e-mail », EN « email »). `autocomplete="email"`, `type="email"`. |
| `contactDialog.message.label` | Message | Message | |
| `contactDialog.message.help` (sous le champ, `aria-describedby`, facultative) | Le contexte, ce que vous attendez et l'échéance si elle existe. | Context, what you expect and the deadline if there is one. | Reprend la phrase de la section Contact de l'Accueil. Une seule aide, courte. |

### 9.3 Erreurs par champ (sous le champ, `aria-describedby`, ton neutre)

| Clé | FR | EN | Notes |
|---|---|---|---|
| `contactDialog.error.nameRequired` | Indiquez votre nom. | Enter your name. | |
| `contactDialog.error.emailRequired` | Indiquez votre adresse e-mail pour que je puisse vous répondre. | Enter your email address so I can reply. | |
| `contactDialog.error.emailInvalid` | Cette adresse e-mail semble incorrecte. Vérifiez qu'elle ressemble à nom@exemple.fr. | This email address doesn't look right. Check that it looks like name@example.com. | |
| `contactDialog.error.messageRequired` | Écrivez votre message. | Write your message. | |
| `contactDialog.error.messageTooShort` | Votre message est trop court. Ajoutez quelques mots (10 caractères au minimum). | Your message is too short. Add a few more words (10 characters minimum). | Seuil : 10. |
| `contactDialog.error.messageTooLong` | Votre message est trop long. Réduisez-le à 5 000 caractères au maximum. | Your message is too long. Please keep it to 5,000 characters or fewer. | Seuil : 5000. FR : espace insécable dans « 5 000 ». |

### 9.4 Envoi, confidentialité

| Clé | FR | EN | Notes |
|---|---|---|---|
| `contactDialog.submit` | Envoyer | Send | |
| `contactDialog.submitting` | Envoi… | Sending… | Bouton `aria-disabled` ; le « … » est le caractère unique U+2026, pas trois points. |
| `contactDialog.privacy` (`--text-small`, gris, sous le bouton) | Vos informations ne servent qu'à vous répondre. Rien n'est enregistré sur ce site ; le message passe par un service d'envoi d'e-mails avant d'arriver dans ma boîte. | Your details are only used to reply to you. Nothing is stored on this site; the message goes through an email delivery service before reaching my inbox. | Factuel : ni « conforme RGPD », ni durée de conservation promise (le service d'envoi et la boîte Gmail gardent ce qu'ils gardent). Voir question 2. |

### 9.5 Succès (zone `role="status"`, reçoit le focus ; bouton « Fermer » en dessous, `contactDialog.close` visible)

| Clé | FR | EN | Notes |
|---|---|---|---|
| `contactDialog.success.title` | Message envoyé | Message sent | |
| `contactDialog.success.text` | Merci. Je vous réponds par e-mail à l'adresse indiquée. | Thank you. I'll reply by email at the address you gave. | Pas de délai. |
| `contactDialog.success.close` (libellé visible du bouton) | Fermer | Close | Le bouton croix du haut garde son texte masqué ; ici le libellé est visible. |

### 9.6 Échecs (zone `role="alert"`, au-dessus du bouton, champs conservés)

Le lien est l'adresse en clair : `<a href="mailto:jasonngueguim@gmail.com">jasonngueguim@gmail.com</a>`. Les textes contiennent le marqueur `{email}` à remplacer par ce lien (rendu en composant, pas par concaténation de chaîne HTML).

| Clé | FR | EN | Notes |
|---|---|---|---|
| `contactDialog.error.network` (réseau ou service indisponible) | Le message n'a pas pu partir. Réessayez dans un instant, ou écrivez-moi directement à {email}. | The message couldn't be sent. Try again in a moment, or write to me directly at {email}. | Couvre aussi « envoi non configuré » (pas de clé côté serveur). |
| `contactDialog.error.rateLimited` (trop de demandes) | Trop de messages ont été envoyés en peu de temps. Patientez un peu avant de réessayer, ou écrivez-moi directement à {email}. | Too many messages were sent in a short time. Wait a little before trying again, or write to me directly at {email}. | |
| `contactDialog.error.mailtoLabel` (`aria-label` du lien, facultatif) | Écrire à jasonngueguim@gmail.com | Email jasonngueguim@gmail.com | Inutile si le texte du lien est l'adresse ; à garder seulement si le lecteur d'écran épelle mal. |

Le champ piège et le délai minimal (anti-spam) n'affichent rien de particulier : un envoi rejeté pour ces raisons reçoit la réponse de succès ou l'erreur `network`, sans message qui explique la règle.

### 9.7 Déclencheurs et navigation

- `nav.contact` (« Contact ») **n'est plus utilisé dans la navigation** (en-tête bureau et menu mobile). Garder la clé : elle sert au lien « Contact » du pied de page, qui ouvre la popup.
- Libellés des déclencheurs inchangés : `home.hero.ctaContact` (« Me contacter » / « Contact me »), `home.contact.cta` (« M'écrire » / « Write to me »). Le bouton Services et les liens « Me contacter » des autres pages gardent leur texte actuel.
- Le texte `home.contact.text` ne change pas (il demande déjà le contexte, l'attente et l'échéance, ce que `contactDialog.message.help` répète en version courte).

### 9.8 Questions ouvertes

1. **Délai de réponse** : le connaissez-vous ? Si oui, une demi-phrase peut s'ajouter à l'intro et au succès (par exemple « sous deux jours ouvrés »). Tant que ce n'est pas connu, le texte ne promet rien.
2. **Confidentialité** : la phrase décrit le fonctionnement prévu (service d'envoi, rien de stocké sur le site). Si vous voulez une page de politique de confidentialité, il faudra un lien ; sinon elle suffit.

### 9.9 Contrôle

Recherche du tiret cadratin dans la §9 : voir le rapport. Aucun `[À COMPLÉTER]`.

## 10. Textes alternatifs des images de partage, lot 6 (2026-12-09)

Statut : **validé le 2026-12-09** par l'utilisateur, avec une modification (CV EN, ci-dessous), et en place dans `src/i18n/dictionaries.ts` (`meta.ogAlt` de chaque page, `blog.articleOgAlt` pour l'article). Source : `docs/directions/og/planche.png` et les PNG du même dossier. Ces textes remplacent les `meta.ogAlt` précédents ; pour l'article, `{title}` est rempli par `src/app/(fr)/blog/[id]/opengraph-image.tsx` (modèle FR ou EN selon la langue de l'article, titre coupé vers 70 caractères sur une frontière de mot dans l'alt seulement).

Règles : une phrase, 125 caractères environ au plus, ce qui est écrit sur l'image et rien d'autre, aucun tiret cadratin. Espace insécable avant « : » en français (règle des dictionnaires). Les dates et statuts de l'image ne sont pas répétés (ils changent avec les données).

### 10.1 Textes

| Page | FR | EN |
|---|---|---|
| Accueil | Wilfried NGUEGUIM, dev full-stack et automatisation IA, à côté d'un aperçu du tableau de bord de Relanceo (exemple illustratif) (inchangé, juste) | Wilfried NGUEGUIM, full-stack and AI automation developer, next to a preview of the Relanceo dashboard (illustrative example) |
| Projets | Projets de Wilfried NGUEGUIM : Relanceo, Manga Recap Studio, Mass Gain Tracker, Kibleo et Pacy Gaming Studio, avec leur statut | Wilfried NGUEGUIM's projects: Relanceo, Manga Recap Studio, Mass Gain Tracker, Kibleo and Pacy Gaming Studio, with status |
| CV | CV de Wilfried NGUEGUIM, développeur full-stack, avec son expérience (alternance, Relanceo) et son master à Sup de Vinci | Resume of Wilfried NGUEGUIM, full-stack developer: work-study experience, Relanceo and a master's at Sup de Vinci (modifié par l'utilisateur le 2026-12-09) |
| Blog (liste) | Blog Jack0237 : automatisation n8n, IA et développement web, avec la chaîne de publication Telegram, Gemini, API, lien | Jack0237 blog on n8n automation, AI and web development, with the publishing chain Telegram, Gemini, API, link |
| Article sans couverture | {title}, article du blog Jack0237 par Wilfried NGUEGUIM | {title}, an article on the Jack0237 blog by Wilfried NGUEGUIM |
| Article avec couverture | {title}, article du blog Jack0237 par Wilfried NGUEGUIM, avec la couverture de l'article | {title}, an article on the Jack0237 blog by Wilfried NGUEGUIM, with the article cover |

### 10.2 Remarques

- **Accueil EN** : « in French » retiré, l'aperçu est maintenant en anglais. Accueil FR : l'image montre le logo, le nom, « Dev full-stack & automatisation IA », jack0237.com et l'aperçu avec la mention « Exemple illustratif » : le texte actuel reste fidèle.
- **CV** : « EDGD Conseil » étant retiré de l'image, le texte ne le cite pas. « Alternance » correspond à l'intitulé du poste, « Relanceo » à la seconde ligne d'expérience, « Sup de Vinci » à la formation. Si l'intitulé change sur l'image, ajuster la parenthèse.
- **Article** : la longueur dépend du titre. Hors titre, le modèle FR fait environ 55 caractères (60 avec couverture) ; le titre d'exemple de la planche (« Comment j'ai automatisé la publication de mon blog avec n8n et Gemini », 70 caractères) mène à environ 125, la limite. Un titre plus long dépasse : le développeur peut couper le titre à environ 70 caractères (avec « … ») dans l'alt, sans toucher à `og:title`.
- **Article avec couverture** : la couverture est celle de l'article, de contenu inconnu ; l'alt ne la décrit pas plus que « la couverture de l'article ». Si l'API fournit un jour une description de l'image, la préférer.
- Les images de l'article sont servies selon la langue de l'article (`postLocale`), pas celle de l'interface : choisir le modèle FR ou EN avec la même règle.

### 10.3 Contrôle

Recherche du tiret cadratin dans la §10 : zéro occurrence. Aucun `[À COMPLÉTER]`.
