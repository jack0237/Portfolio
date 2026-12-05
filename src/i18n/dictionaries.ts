// Textes publics FR / EN. Accueil repris de docs/CONTENT.md (refonte 2, validé le 2026-12-05 :
// phrase de valeur V3, Flux gardé, aucune mention de gratuité).
// Règles : aucun tiret cadratin, aucune donnée inventée, casse normale (aucune capitale forcée en CSS).
// Espaces insécables (U+00A0) avant « ? », « : » et « ! » dans les textes français.
import { KIBLEO_URL, type Locale } from "@/lib/site";

export type Automation = {
  id: string;
  name: string;
  stack: string;
  description: string;
  note?: string;
  steps: string[];
  diagramLabel: string;
};

/** Automatisation détaillée de la page Projets (CONTENT.md 6.4). */
export type AutomationDetail = {
  id: string;
  name: string;
  stack: string;
  problem: string;
  does: string;
  detail: string;
  steps: string[];
  diagramLabel: string;
};

/** Capture d'un projet (ASSETS.md, lot 2) : fichiers `public/images/projects/<base>-{540,1080}.{avif,webp}`. */
export type ProjectCapture = { base: string; width: number; height: number; alt: string; caption: string };

/** Ligne « Autres projets » (CONTENT.md 6.5) : capture et lien seulement s'ils existent. */
export type OtherProject = {
  id: string;
  name: string;
  status: string;
  category: string;
  text: string;
  tags: string;
  capture?: ProjectCapture;
  link?: string;
};

export type Service = { title: string; text: string; stack: string };
export type StackGroup = { label: string; tools: string };

const fr = {
  locale: "fr" as Locale,
  global: { skip: "Aller au contenu" },
  meta: {
    title: "Wilfried NGUEGUIM | Dev full-stack & automatisation IA",
    description:
      "Wilfried NGUEGUIM (Jack0237), développeur full-stack : applis web et mobiles, automatisations n8n et IA. Relanceo en ligne, projets, blog et contact.",
    ogDescription: "Dev full-stack et automatisation n8n / IA. Projets, services et blog.",
    ogAlt: "Wilfried NGUEGUIM, dev full-stack et automatisation IA",
    jobTitle: "Développeur full-stack et automatisation IA",
    ogLocale: "fr_FR",
  },
  nav: {
    label: "Navigation principale",
    logoAria: "retour à l'accueil",
    projects: "Projets",
    resume: "CV",
    blog: "Blog",
    contact: "Contact",
    menu: "Menu",
  },
  lang: {
    group: "Langue du site",
  },
  newTab: "nouvel onglet",
  footer: {
    role: "Dev full-stack & automatisation IA",
    pages: "Pages",
    profiles: "Profils",
    cvTitle: "CV",
    cv: "Télécharger mon CV (PDF)",
    updated: "Mise à jour :",
  },
  home: {
    hero: {
      availability: "Disponible en CDI et en freelance",
      name: "Wilfried NGUEGUIM",
      title: "Dev full-stack & automatisation IA",
      value:
        "Je développe des applis web et mobiles, et j'automatise les tâches répétitives avec n8n et l'IA. Mon dernier produit, Relanceo, est en ligne.",
      ctaProjects: "Voir mes projets",
      ctaContact: "Me contacter",
      profilesLabel: "Profils et e-mail",
    },
    projects: {
      title: "Projets",
      all: "Tous les projets",
      relanceo: {
        meta: "SaaS, en production",
        name: "Relanceo",
        subtitle: "Le suivi des factures et la relance des impayés, pour les TPE et les indépendants.",
        problemLabel: "Le problème",
        problem:
          "Relancer un client qui tarde à payer prend du temps et finit souvent par passer à la trappe. Pour une TPE ou un indépendant, chaque retard pèse sur la trésorerie.",
        doesLabel: "Ce que ça fait",
        does: [
          "Suit chaque facture et envoie les relances par e-mail au bon moment, au nom de l'entreprise.",
          "Arrête les relances dès qu'une facture est marquée payée.",
          "Permet de travailler à plusieurs sur un même compte, avec invitations et rôles.",
        ],
        stackLabel: "Stack",
        stack: ["React", "TypeScript", "Node.js", "Fastify", "PostgreSQL", "Docker"],
        cta: "Voir Relanceo en ligne",
        alt: "Page d'accueil de relanceo.cloud : présentation du produit et aperçu illustratif du tableau de bord (total impayé, factures en retard, retard moyen).",
        caption: "relanceo.cloud, page d'accueil, capturée le 5 décembre 2026.",
      },
      automations: {
        title: "Automatisations n8n / IA",
        stackLabel: "Stack :",
        items: [
          {
            id: "blog",
            name: "Blog automatique",
            stack: "n8n, Gemini, Telegram, API du site",
            description:
              "J'envoie un sujet à un bot Telegram. Gemini rédige l'article, le workflow l'enregistre dans la base du site, le blog l'affiche, et le bot me renvoie le lien.",
            note: "Les articles de la section Blog, plus bas, arrivent par ce chemin.",
            steps: ["Telegram", "Gemini", "API", "Lien"],
            diagramLabel:
              "Message Telegram, rédaction par Gemini, enregistrement via l'API du site, envoi du lien de l'article.",
          },
          {
            id: "manga",
            name: "Recaps manga en vidéo",
            stack: "n8n, Gemini, ElevenLabs, FFmpeg, Python",
            description:
              "J'envoie le titre d'un manga et un chapitre sur Telegram. Le workflow récupère les pages, fait écrire le script par Gemini, génère la voix off, puis monte une vidéo verticale sous-titrée qu'il me renvoie, prête pour TikTok.",
            steps: ["Telegram", "Pages", "Gemini", "Voix off", "Montage", "Vidéo"],
            diagramLabel:
              "Message Telegram, récupération des pages, script écrit par Gemini, voix off, montage vidéo, envoi de la vidéo sur Telegram.",
          },
          {
            id: "flux",
            name: "Pipeline éditorial Flux",
            stack: "n8n, Gemini, Telegram, PostgreSQL",
            description:
              "Le workflow lit une sélection de flux RSS, écarte les doublons et fait rédiger un résumé court par Gemini. Chaque carte m'arrive sur Telegram avec deux boutons, publier ou rejeter : rien n'est publié sans validation humaine.",
            note: "Conçu pour Flux, un projet d'appli mobile de culture générale.",
            steps: ["Déclenchement planifié", "RSS", "Doublons", "Gemini", "Telegram", "Publication"],
            diagramLabel:
              "Déclenchement planifié, lecture des flux RSS, suppression des doublons, résumé par Gemini, validation sur Telegram, publication.",
          },
        ] as Automation[],
      },
    },
    services: {
      title: "Services",
      intro: "Je prends des missions de développement web, mobile et d'automatisation, en CDI ou en freelance.",
      cta: "Discuter d'une mission",
      items: [
        {
          title: "Sites et applis web",
          text: "Un site rapide ou une application métier sur mesure, en ligne et facile à faire évoluer, de la maquette au déploiement.",
          stack: "React, Next.js, Node.js, PostgreSQL",
        },
        {
          title: "Applis mobiles",
          text: "Une appli iOS et Android à partir d'une seule base de code, reliée à votre back-office ou à votre API.",
          stack: "React Native, Expo",
        },
        {
          title: "Automatisations n8n / IA",
          text: "Les tâches répétitives confiées à un workflow n8n, avec de l'IA quand elle apporte quelque chose et une validation humaine là où il en faut.",
          stack: "n8n, Gemini, Claude, Telegram",
        },
      ] as Service[],
    },
    stack: {
      title: "Stack",
      intro: "Les outils derrière les projets de cette page.",
      groups: [
        { label: "Front", tools: "React, Next.js, TypeScript" },
        { label: "Back", tools: "Node.js, Fastify, PostgreSQL" },
        { label: "Mobile", tools: "React Native, Expo" },
        { label: "Automatisation / IA", tools: "n8n, API Gemini, API Claude" },
        { label: "Infra", tools: "Docker, Traefik" },
      ] as StackGroup[],
    },
    blog: {
      title: "Blog",
      all: "Tout le blog",
      minRead: "min de lecture",
      readAria: "Lire l'article :",
      /** Mention affichée quand la langue de l'article diffère de celle de la page. */
      inLang: { fr: "en français", en: "en anglais" } as Record<Locale, string>,
      empty: "Aucun article à afficher pour le moment.",
    },
    contact: {
      title: "Parlons-en",
      text: "Vous recrutez, vous avez une mission ou un projet à lancer ? Écrivez-moi : il est utile d'indiquer le contexte, ce que vous attendez et l'échéance si elle existe.",
      cta: "M'écrire",
      cv: "Télécharger mon CV",
      cvSuffix: " (PDF)",
      profilesLabel: "Profils et e-mail",
    },
  },
  projects: {
    meta: {
      title: "Projets : Relanceo, automatisations n8n et IA, apps",
      description:
        "Les projets de Wilfried NGUEGUIM (Jack0237) : Relanceo en ligne, automatisations n8n et IA, apps web et mobiles, avec leur stack.",
      ogDescription:
        "Relanceo, automatisations n8n et IA, apps web et mobiles : ce que j'ai construit et avec quoi.",
    },
    title: "Projets",
    intro:
      "Un SaaS en ligne, des automatisations qui tournent sur mes propres outils, et quelques applications à différents stades. Pour chacun : le problème, ce que ça fait, la stack.",
    relanceoIsolation:
      "Chaque entreprise ne voit que ses propres factures : les données sont isolées entre comptes, et un tableau de bord d'administration séparé permet de suspendre un compte.",
    automations: {
      title: "Automatisations n8n / IA",
      intro:
        "Des workflows et outils construits pour mes propres besoins ou pour un usage interne. Chacun décrit ce qui entre, ce qui se passe au milieu et ce qui sort.",
      stackLabel: "Stack :",
      problemLabel: "Le problème",
      doesLabel: "Ce que ça fait",
      items: [
        {
          id: "blog",
          name: "Blog automatique",
          stack: "n8n, Gemini, Telegram, API du site",
          problem: "Publier régulièrement demande de rédiger, mettre en forme et poster à la main.",
          does: "J'envoie un sujet à un bot Telegram. Gemini rédige l'article, le workflow l'enregistre via l'API du site, le blog l'affiche, et le bot me renvoie le lien.",
          detail:
            "Le workflow publie en appelant la même API que celle qui alimente ce site. Les articles de la section Blog arrivent par ce chemin.",
          steps: ["Telegram", "Gemini", "API", "Lien"],
          diagramLabel:
            "Message Telegram, rédaction par Gemini, enregistrement via l'API du site, envoi du lien de l'article.",
        },
        {
          id: "manga",
          name: "Recaps manga en vidéo",
          stack: "n8n, Gemini, ElevenLabs, FFmpeg, Python",
          problem:
            "Un recap vidéo demande de lire le chapitre, écrire un script, enregistrer une voix et monter l'image : plusieurs heures pour une seule vidéo.",
          does: "J'envoie le titre d'un manga et un chapitre sur Telegram. Le workflow récupère les pages, fait écrire le script par Gemini, génère la voix off, puis monte une vidéo verticale sous-titrée qu'il me renvoie, prête pour TikTok.",
          detail:
            "Le montage est fait par des scripts Python et FFmpeg appelés depuis le workflow. Une version web du même outil existe, voir « Autres projets ».",
          steps: ["Telegram", "Pages", "Gemini", "Voix off", "Montage", "Vidéo"],
          diagramLabel:
            "Message Telegram, récupération des pages, script écrit par Gemini, voix off, montage vidéo, envoi de la vidéo sur Telegram.",
        },
        {
          id: "flux",
          name: "Pipeline éditorial Flux",
          stack: "n8n, Gemini, Telegram, PostgreSQL",
          problem:
            "Alimenter une appli de culture générale en contenus courts demande de suivre beaucoup de sources et de trier.",
          does: "Le workflow lit une sélection de flux RSS, écarte les doublons et fait rédiger un résumé court par Gemini. Chaque carte m'arrive sur Telegram avec deux boutons, publier ou rejeter : rien n'est publié sans validation humaine.",
          detail:
            "Conçu pour Flux, un projet d'appli mobile de culture générale (projet archivé, le workflow reste une réalisation).",
          steps: ["Déclenchement planifié", "RSS", "Doublons", "Gemini", "Telegram", "Publication"],
          diagramLabel:
            "Déclenchement planifié, lecture des flux RSS, suppression des doublons, résumé par Gemini, validation sur Telegram, publication.",
        },
        {
          id: "ad-studio",
          name: "Ad Studio",
          stack: "React, Vite, TypeScript, Fastify, PostgreSQL, API Claude, Docker",
          problem:
            "Produire des visuels publicitaires fidèles à une charte graphique demande un graphiste, ou donne des résultats génériques avec les outils grand public.",
          does: "Application web interne qui compose des fiches publicitaires pour Facebook à partir d'une charte de marque : gabarits à mises en page variées, bibliothèque d'images de fond, aperçu dans le fil Facebook, export en PNG.",
          detail:
            "La mise en page suit des règles de design écrites ; l'IA est limitée à l'aide à la rédaction du texte, avec un plafond de dépense mensuel.",
          steps: ["Charte", "Gabarit", "Texte", "Aperçu", "Export PNG"],
          diagramLabel:
            "Choix de la charte, d'un gabarit, rédaction du texte avec aide de l'IA, aperçu Facebook, export en image PNG.",
        },
      ] as AutomationDetail[],
    },
    others: {
      title: "Autres projets",
      link: "Voir",
      statusLabel: "Statut :",
      tagsLabel: "Stack :",
      items: [
        {
          id: "manga-recap-studio",
          name: "Manga Recap Studio",
          status: "En service, accès privé",
          category: "Application web, vidéo",
          text: "Version web du pipeline de recaps manga. On donne un titre et un chapitre, l'app écrit le script scène par scène avec Claude, on le corrige dans l'interface, puis elle génère la voix et monte une vidéo verticale avec sous-titres mot par mot.",
          tags: "Python, FastAPI, React, Tailwind, FFmpeg, ElevenLabs, Docker",
        },
        {
          id: "mass-gain-tracker",
          name: "Mass Gain Tracker",
          status: "Test interne Google Play",
          category: "Application mobile (Android)",
          text: "Application Android de suivi de prise de masse : objectifs de calories et de macros ajustés toutes les deux semaines selon le poids, idées de repas par créneau, dîners préparés le dimanche et rappels pour ne plus oublier de manger.",
          tags: "React Native, Expo, TypeScript, Fastify, PostgreSQL",
        },
        {
          id: "kibleo",
          name: "Kibleo",
          status: "En production, pilote",
          category: "SaaS B2B",
          text: "Outil de prospection pour trouver des TPE et PME à partir de l'annuaire officiel des entreprises françaises (SIRENE), avec filtres, fiche entreprise, listes, pipeline et relances. L'utilisateur contacte lui-même ses prospects : Kibleo n'envoie aucun e-mail à leur place.",
          tags: "TypeScript, React, Fastify, PostgreSQL (PostGIS), Docker",
          capture: {
            base: "kibleo-pipeline",
            width: 1080,
            height: 572,
            alt: "Pipeline de prospection de Kibleo : colonnes À contacter, Contacté et Relance avec des entreprises de démonstration.",
            caption: "Kibleo, pipeline de l'application, données fictives.",
          },
          link: KIBLEO_URL,
        },
        {
          id: "pacy-gaming-studio",
          name: "Pacy Gaming Studio",
          status: "En développement",
          category: "Site vitrine",
          text: "Site vitrine d'un studio de jeux vidéo : catalogue de jeux, fiches, actualités, compte utilisateur, en français et en anglais. Pas encore en ligne.",
          tags: "Next.js, TypeScript, Tailwind, next-intl, Drizzle, SQLite",
          capture: {
            base: "pgs-accueil",
            width: 1080,
            height: 600,
            alt: "Page d'accueil du site de Pacy Gaming Studio : menu et carrousel du jeu Maya : Ultimate Adventure.",
            caption: "Pacy Gaming Studio, page d'accueil, maquette locale, site non publié.",
          },
        },
      ] as OtherProject[],
    },
  },
  notFound: {
    title: "Page introuvable",
    text: "Cette page n'existe pas, ou plus.",
    back: "Retour à l'accueil",
  },
};

export type Dictionary = typeof fr;

const en: Dictionary = {
  locale: "en",
  global: { skip: "Skip to content" },
  meta: {
    title: "Wilfried NGUEGUIM | Full-stack & AI automation developer",
    description:
      "Wilfried NGUEGUIM (Jack0237), full-stack developer: web and mobile apps, n8n and AI automations. Relanceo is live. Projects, blog and contact.",
    ogDescription: "Full-stack developer and n8n / AI automation. Projects, services and blog.",
    ogAlt: "Wilfried NGUEGUIM, full-stack and AI automation developer",
    jobTitle: "Full-stack and AI automation developer",
    ogLocale: "en_US",
  },
  nav: {
    label: "Main navigation",
    logoAria: "back to home",
    projects: "Projects",
    resume: "Resume",
    blog: "Blog",
    contact: "Contact",
    menu: "Menu",
  },
  lang: {
    group: "Site language",
  },
  newTab: "opens in a new tab",
  footer: {
    role: "Full-stack & AI automation developer",
    pages: "Pages",
    profiles: "Profiles",
    cvTitle: "Resume",
    cv: "Download my resume (PDF, in French)",
    updated: "Updated:",
  },
  home: {
    hero: {
      availability: "Open to full-time roles and freelance work",
      name: "Wilfried NGUEGUIM",
      title: "Full-stack & AI automation developer",
      value:
        "I develop web and mobile apps, and I automate repetitive tasks with n8n and AI. My latest product, Relanceo, is live.",
      ctaProjects: "See my projects",
      ctaContact: "Contact me",
      profilesLabel: "Profiles and email",
    },
    projects: {
      title: "Projects",
      all: "All projects",
      relanceo: {
        meta: "SaaS, live",
        name: "Relanceo",
        subtitle: "Invoice tracking and late-payment reminders for small businesses and freelancers.",
        problemLabel: "The problem",
        problem:
          "Chasing a client who pays late takes time, and it is easy to let it slide. For a small business or a freelancer, every late invoice weighs on cash flow.",
        doesLabel: "What it does",
        does: [
          "Tracks every invoice and sends email reminders at the right time, under the company's own name.",
          "Stops reminders as soon as an invoice is marked as paid.",
          "Lets a team share one account, with invitations and roles.",
        ],
        stackLabel: "Stack",
        stack: ["React", "TypeScript", "Node.js", "Fastify", "PostgreSQL", "Docker"],
        cta: "See Relanceo live",
        alt: "relanceo.cloud home page: product overview and an illustrative dashboard preview (total unpaid, overdue invoices, average delay).",
        caption: "relanceo.cloud, home page, captured on 5 December 2026.",
      },
      automations: {
        title: "n8n / AI automations",
        stackLabel: "Stack:",
        items: [
          {
            id: "blog",
            name: "Self-publishing blog",
            stack: "n8n, Gemini, Telegram, site API",
            description:
              "I send a topic to a Telegram bot. Gemini writes the article, the workflow saves it to the site's database, the blog displays it, and the bot replies with the link.",
            note: "The posts in the Blog section below come in this way.",
            steps: ["Telegram", "Gemini", "API", "Link"],
            diagramLabel:
              "Telegram message, article written by Gemini, saved through the site API, article link sent back.",
          },
          {
            id: "manga",
            name: "Manga recap videos",
            stack: "n8n, Gemini, ElevenLabs, FFmpeg, Python",
            description:
              "I send a manga title and a chapter number on Telegram. The workflow fetches the pages, has Gemini write the script, generates the voice-over, then edits a subtitled vertical video and sends it back, ready for TikTok.",
            steps: ["Telegram", "Pages", "Gemini", "Voice-over", "Editing", "Video"],
            diagramLabel:
              "Telegram message, page retrieval, script written by Gemini, voice-over, video editing, video sent back on Telegram.",
          },
          {
            id: "flux",
            name: "Flux editorial pipeline",
            stack: "n8n, Gemini, Telegram, PostgreSQL",
            description:
              "The workflow reads a set of RSS feeds, drops duplicates and has Gemini draft a short summary. Each card reaches me on Telegram with two buttons, publish or reject, so nothing goes live without a human check.",
            note: "Built for Flux, a general-knowledge mobile app project.",
            steps: ["Scheduled trigger", "RSS", "Duplicates", "Gemini", "Telegram", "Publication"],
            diagramLabel:
              "Scheduled trigger, RSS feeds read, duplicates removed, summary by Gemini, approval on Telegram, publication.",
          },
        ],
      },
    },
    services: {
      title: "Services",
      intro: "I take on web, mobile and automation work, as a full-time hire or as a freelancer.",
      cta: "Discuss a project",
      items: [
        {
          title: "Websites and web apps",
          text: "A fast website or a custom business app, live and easy to extend, from mockup to deployment.",
          stack: "React, Next.js, Node.js, PostgreSQL",
        },
        {
          title: "Mobile apps",
          text: "One codebase for an iOS and Android app, connected to your back office or API.",
          stack: "React Native, Expo",
        },
        {
          title: "n8n / AI automations",
          text: "Repetitive tasks handed over to an n8n workflow, with AI where it helps and a human check where one is needed.",
          stack: "n8n, Gemini, Claude, Telegram",
        },
      ],
    },
    stack: {
      title: "Stack",
      intro: "The tools behind the projects on this page.",
      groups: [
        { label: "Front end", tools: "React, Next.js, TypeScript" },
        { label: "Back end", tools: "Node.js, Fastify, PostgreSQL" },
        { label: "Mobile", tools: "React Native, Expo" },
        { label: "Automation / AI", tools: "n8n, Gemini API, Claude API" },
        { label: "Infra", tools: "Docker, Traefik" },
      ],
    },
    blog: {
      title: "Blog",
      all: "All posts",
      minRead: "min read",
      readAria: "Read the article:",
      inLang: { fr: "in French", en: "in English" },
      empty: "No posts to show right now.",
    },
    contact: {
      title: "Let's talk",
      text: "Hiring, or have a project to start? Write to me: it helps to include the context, what you expect and the deadline if there is one.",
      cta: "Write to me",
      cv: "Download my resume (in French)",
      cvSuffix: ", PDF",
      profilesLabel: "Profiles and email",
    },
  },
  projects: {
    meta: {
      title: "Projects: Relanceo, n8n and AI automations, apps",
      description:
        "Projects by Wilfried NGUEGUIM (Jack0237): Relanceo is live, n8n and AI automations, web and mobile apps, with their stack.",
      ogDescription: "Relanceo, n8n and AI automations, web and mobile apps: what I built and with what.",
    },
    title: "Projects",
    intro:
      "A live SaaS, automations running on my own tools, and a few apps at different stages. For each one: the problem, what it does, the stack.",
    relanceoIsolation:
      "Each company only sees its own invoices: data is isolated between accounts, and a separate admin dashboard can suspend an account.",
    automations: {
      title: "n8n / AI automations",
      intro:
        "Workflows and tools built for my own needs or for internal use. Each one describes what goes in, what happens in between and what comes out.",
      stackLabel: "Stack:",
      problemLabel: "The problem",
      doesLabel: "What it does",
      items: [
        {
          id: "blog",
          name: "Self-publishing blog",
          stack: "n8n, Gemini, Telegram, site API",
          problem: "Publishing regularly means writing, formatting and posting by hand.",
          does: "I send a topic to a Telegram bot. Gemini writes the article, the workflow saves it through the site API, the blog displays it, and the bot replies with the link.",
          detail:
            "The workflow publishes by calling the same API that feeds this site. The posts in the Blog section come in this way.",
          steps: ["Telegram", "Gemini", "API", "Link"],
          diagramLabel:
            "Telegram message, article written by Gemini, saved through the site API, article link sent back.",
        },
        {
          id: "manga",
          name: "Manga recap videos",
          stack: "n8n, Gemini, ElevenLabs, FFmpeg, Python",
          problem:
            "A recap video means reading the chapter, writing a script, recording a voice and editing the footage: hours of work for a single video.",
          does: "I send a manga title and a chapter number on Telegram. The workflow fetches the pages, has Gemini write the script, generates the voice-over, then edits a subtitled vertical video and sends it back, ready for TikTok.",
          detail:
            "The editing is done by Python and FFmpeg scripts called from the workflow. A web version of the same tool exists, see \"Other projects\".",
          steps: ["Telegram", "Pages", "Gemini", "Voice-over", "Editing", "Video"],
          diagramLabel:
            "Telegram message, page retrieval, script written by Gemini, voice-over, video editing, video sent back on Telegram.",
        },
        {
          id: "flux",
          name: "Flux editorial pipeline",
          stack: "n8n, Gemini, Telegram, PostgreSQL",
          problem:
            "Feeding a general-knowledge app with short content means following many sources and sorting through them.",
          does: "The workflow reads a set of RSS feeds, drops duplicates and has Gemini draft a short summary. Each card reaches me on Telegram with two buttons, publish or reject, so nothing goes live without a human check.",
          detail:
            "Built for Flux, a general-knowledge mobile app project (archived; the workflow stays as a finished piece of work).",
          steps: ["Scheduled trigger", "RSS", "Duplicates", "Gemini", "Telegram", "Publication"],
          diagramLabel:
            "Scheduled trigger, RSS feeds read, duplicates removed, summary by Gemini, approval on Telegram, publication.",
        },
        {
          id: "ad-studio",
          name: "Ad Studio",
          stack: "React, Vite, TypeScript, Fastify, PostgreSQL, Claude API, Docker",
          problem:
            "Producing ad visuals that match a brand guide takes a designer, or gives generic results with mainstream tools.",
          does: "Internal web app that builds Facebook ad cards from a brand guide: templates with varied layouts, a library of background images, a preview in the Facebook feed, PNG export.",
          detail:
            "Layout follows written design rules; AI is limited to help with writing the copy, with a monthly spending cap.",
          steps: ["Brand guide", "Template", "Copy", "Preview", "PNG export"],
          diagramLabel: "Brand guide chosen, template picked, copy written with AI help, Facebook preview, PNG export.",
        },
      ],
    },
    others: {
      title: "Other projects",
      link: "View",
      statusLabel: "Status:",
      tagsLabel: "Stack:",
      items: [
        {
          id: "manga-recap-studio",
          name: "Manga Recap Studio",
          status: "In use, private access",
          category: "Web app, video",
          text: "Web version of the manga recap pipeline. You give a title and a chapter, the app writes the script scene by scene with Claude, you edit it in the interface, then it generates the voice and edits a vertical video with word-by-word subtitles.",
          tags: "Python, FastAPI, React, Tailwind, FFmpeg, ElevenLabs, Docker",
        },
        {
          id: "mass-gain-tracker",
          name: "Mass Gain Tracker",
          status: "Internal testing on Google Play",
          category: "Mobile app (Android)",
          text: "Android app for tracking a muscle-gain diet: calorie and macro targets adjusted every two weeks from body weight, meal ideas for each slot, Sunday batch-cooked dinners, and reminders so meals are not forgotten.",
          tags: "React Native, Expo, TypeScript, Fastify, PostgreSQL",
        },
        {
          id: "kibleo",
          name: "Kibleo",
          status: "Live, pilot phase",
          category: "B2B SaaS",
          text: "Prospecting tool to find small and mid-sized French companies from the official business register (SIRENE), with filters, company pages, lists, a pipeline and follow-ups. Users contact prospects themselves: Kibleo sends no email on their behalf.",
          tags: "TypeScript, React, Fastify, PostgreSQL (PostGIS), Docker",
          capture: {
            base: "kibleo-pipeline",
            width: 1080,
            height: 572,
            alt: "Kibleo prospecting pipeline, French interface: À contacter (to contact), Contacté (contacted) and Relance (follow-up) columns with demo companies.",
            caption: "Kibleo, app pipeline, sample data.",
          },
          link: KIBLEO_URL,
        },
        {
          id: "pacy-gaming-studio",
          name: "Pacy Gaming Studio",
          status: "In development",
          category: "Showcase website",
          text: "Showcase website for a video game studio: game catalogue, game pages, news, user accounts, in French and English. Not online yet.",
          tags: "Next.js, TypeScript, Tailwind, next-intl, Drizzle, SQLite",
          capture: {
            base: "pgs-accueil",
            width: 1080,
            height: 600,
            alt: "Pacy Gaming Studio website home page: menu and carousel for the game Maya: Ultimate Adventure.",
            caption: "Pacy Gaming Studio, home page, local mockup, site not published.",
          },
        },
      ],
    },
  },
  notFound: {
    title: "Page not found",
    text: "This page does not exist, or no longer does.",
    back: "Back to home",
  },
};

export const dictionaries: Record<Locale, Dictionary> = { fr, en };
export const getDictionary = (locale: Locale) => dictionaries[locale];
