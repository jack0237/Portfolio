// Textes publics FR / EN. Accueil repris de docs/CONTENT.md (refonte 2, validé le 2026-12-05 :
// phrase de valeur V3, Flux gardé, aucune mention de gratuité).
// Règles : aucun tiret cadratin, aucune donnée inventée, casse normale (aucune capitale forcée en CSS).
// Espaces insécables (U+00A0) avant « ? », « : » et « ! » dans les textes français.
import type { Locale } from "@/lib/site";

export type Automation = {
  id: string;
  name: string;
  stack: string;
  description: string;
  note?: string;
  steps: string[];
  diagramLabel: string;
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
    logoAria: "Jack0237, retour à l'accueil",
    projects: "Projets",
    resume: "CV",
    blog: "Blog",
    contact: "Contact",
    menu: "Menu",
  },
  lang: {
    group: "Langue du site",
    /** Lien vers l'autre langue dans le menu mobile, écrit dans la langue cible. */
    other: "English",
    otherLang: "en" as Locale,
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
        stack: "React, TypeScript, Node.js, Fastify, PostgreSQL, Docker",
        cta: "Voir Relanceo en ligne",
        alt: "Page d'accueil de Relanceo : titre « Le copilote calme de votre trésorerie » et boutons de création de compte.",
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
      emptyLink: "Voir le blog",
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
    logoAria: "Jack0237, back to home",
    projects: "Projects",
    resume: "Resume",
    blog: "Blog",
    contact: "Contact",
    menu: "Menu",
  },
  lang: {
    group: "Site language",
    other: "Français",
    otherLang: "fr",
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
        stack: "React, TypeScript, Node.js, Fastify, PostgreSQL, Docker",
        cta: "See Relanceo live",
        alt: "Relanceo home page: the headline “Le copilote calme de votre trésorerie” and the sign-up buttons.",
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
      emptyLink: "Go to the blog",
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
  notFound: {
    title: "Page not found",
    text: "This page does not exist, or no longer does.",
    back: "Back to home",
  },
};

export const dictionaries: Record<Locale, Dictionary> = { fr, en };
export const getDictionary = (locale: Locale) => dictionaries[locale];
