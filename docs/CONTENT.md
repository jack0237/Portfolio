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
| `description` | Wilfried NGUEGUIM (Jack0237), développeur full-stack : applis web et mobiles, automatisations n8n et IA. Relanceo en ligne, projets, blog et contact. (149) | Wilfried NGUEGUIM (Jack0237), full-stack developer: web and mobile apps, n8n and AI automations. Relanceo is live. Projects, blog and contact. (142) |
| `og:title` | identique au `title` | identique au `title` |
| `og:description` | Dev full-stack et automatisation n8n / IA. Projets, services et blog. | Full-stack developer and n8n / AI automation. Projects, services and blog. |
| `og:image:alt` | Wilfried NGUEGUIM, dev full-stack et automatisation IA | Wilfried NGUEGUIM, full-stack and AI automation developer |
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
