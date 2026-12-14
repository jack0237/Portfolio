// Textes publics FR / EN. Accueil repris de docs/CONTENT.md (refonte 2, validé le 2026-12-05 :
// phrase de valeur V3, Flux gardé, aucune mention de gratuité) ; Projets (CONTENT 6) et CV (CONTENT 7)
// sont gérés ici, plus dans l'API ; le cadre du blog (CONTENT 8) aussi, les articles restent lus dans l'API.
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

/** Poste du CV (CONTENT.md 7.3) : intitulé, entreprise, dates, puces, stack. */
export type CvJob = {
  kind: "job";
  id: string;
  title: string;
  org: string;
  dates: string;
  bullets: string[];
  stack: string;
};
/** Rubrique « Produits et automatisations » du CV (CONTENT.md 7.3), séparée de l'emploi. */
export type CvProducts = {
  kind: "products";
  id: string;
  title: string;
  items: { id: string; text: string; stack: string; dates?: string }[];
};
/** Ligne de formation du CV (CONTENT.md 7.4) : diplôme, école, dates, sans puces. */
export type CvEducation = { id: string; title: string; org: string; dates: string };

const fr = {
  locale: "fr" as Locale,
  global: { skip: "Aller au contenu" },
  meta: {
    title: "Wilfried NGUEGUIM | Dev full-stack & automatisation IA",
    description:
      "Wilfried NGUEGUIM (Jack0237), développeur full-stack et freelance n8n : sites, applis web et mobiles, automatisations IA. Relanceo en ligne, projets et contact.",
    ogDescription: "Dev full-stack et automatisation n8n / IA. Projets, services et blog.",
    /**
     * Texte alternatif de l'image de partage de la page (og:image:alt, twitter:image:alt), qui décrit l'image
     * `public/og/og-<page>-<langue>.png` servie (CONTENT.md 10, validé le 2026-12-09).
     */
    ogAlt:
      "Wilfried NGUEGUIM, dev full-stack et automatisation IA, à côté d'un aperçu du tableau de bord de Relanceo (exemple illustratif)",
    /** Premier maillon du fil d'Ariane (JSON-LD BreadcrumbList). */
    breadcrumbHome: "Accueil",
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
              "J'envoie un sujet à un bot Telegram. Gemini rédige l'article, le bot m'envoie l'aperçu, et je valide ou refuse. Une fois validé, le workflow l'enregistre dans la base du site et le bot me renvoie le lien.",
            note: "Les articles de la section Blog, plus bas, arrivent par ce chemin.",
            steps: ["Telegram", "Gemini", "Validation", "API", "Lien"],
            diagramLabel:
              "Message Telegram, rédaction par Gemini, validation sur Telegram, enregistrement via l'API du site, envoi du lien de l'article.",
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
  // Popup de contact (CONTENT.md 9, textes validés le 2026-12-06). {email} : lien mailto rendu par le composant.
  contactDialog: {
    title: "Écrivez-moi",
    intro: "Vous recrutez ou vous avez un projet ? Je lis chaque message et je réponds par e-mail.",
    close: "Fermer",
    formAria: "Formulaire de contact",
    name: { label: "Nom" },
    email: { label: "E-mail" },
    message: {
      label: "Message",
      help: "Le contexte, ce que vous attendez et l'échéance si elle existe.",
    },
    error: {
      nameRequired: "Indiquez votre nom.",
      emailRequired: "Indiquez votre adresse e-mail pour que je puisse vous répondre.",
      emailInvalid: "Cette adresse e-mail semble incorrecte. Vérifiez qu'elle ressemble à nom@exemple.fr.",
      messageRequired: "Écrivez votre message.",
      messageTooShort: "Votre message est trop court. Ajoutez quelques mots (10 caractères au minimum).",
      messageTooLong: "Votre message est trop long. Réduisez-le à 5 000 caractères au maximum.",
      network: "Le message n'a pas pu partir. Réessayez dans un instant, ou écrivez-moi directement à {email}.",
      rateLimited:
        "Trop de messages ont été envoyés en peu de temps. Patientez un peu avant de réessayer, ou écrivez-moi directement à {email}.",
    },
    submit: "Envoyer",
    submitting: "Envoi…",
    privacy:
      "Vos informations ne servent qu'à vous répondre. Rien n'est enregistré sur ce site ; le message passe par un service d'envoi d'e-mails avant d'arriver dans ma boîte.",
    success: {
      title: "Message envoyé",
      text: "Merci. Je vous réponds par e-mail à l'adresse indiquée.",
      close: "Fermer",
    },
  },
  projects: {
    meta: {
      title: "Projets de Wilfried NGUEGUIM : Relanceo, automatisations n8n",
      description:
        "Les projets de Wilfried NGUEGUIM (Jack0237) : Relanceo en ligne, automatisations n8n et IA, apps web et mobiles, avec leur stack.",
      ogDescription:
        "Relanceo, automatisations n8n et IA, apps web et mobiles : ce que j'ai construit et avec quoi.",
      ogAlt:
        "Projets de Wilfried NGUEGUIM : Relanceo, Manga Recap Studio, Mass Gain Tracker, Kibleo et Pacy Gaming Studio, avec leur statut",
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
          does: "J'envoie un sujet à un bot Telegram. Gemini rédige l'article, le bot m'envoie l'aperçu, et je valide ou refuse. Une fois validé, le workflow l'enregistre via l'API du site et le bot me renvoie le lien.",
          detail:
            "Le workflow publie en appelant la même API que celle qui alimente ce site. Les articles de la section Blog arrivent par ce chemin.",
          steps: ["Telegram", "Gemini", "Validation", "API", "Lien"],
          diagramLabel:
            "Message Telegram, rédaction par Gemini, validation sur Telegram, enregistrement via l'API du site, envoi du lien de l'article.",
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
  resume: {
    meta: {
      title: "CV de Wilfried NGUEGUIM, développeur full-stack",
      description:
        "CV de Wilfried NGUEGUIM (Jack0237), développeur full-stack : expérience, formation et compétences en React, Node.js, React Native et n8n.",
      ogDescription: "Parcours, formation et compétences de Wilfried NGUEGUIM, dev full-stack. CV en PDF.",
      ogAlt:
        "CV de Wilfried NGUEGUIM, développeur full-stack, avec son expérience (alternance, Relanceo) et son master à Sup de Vinci",
    },
    title: "CV",
    intro:
      "Développeur full-stack et automatisation : mon parcours, ma formation et mes compétences, avec le CV à télécharger.",
    download: "Télécharger mon CV (PDF)",
    /** Complément lu après le texte visible (nom accessible : « Télécharger mon CV (PDF), en français »). */
    downloadSuffix: ", en français",
    stackLabel: "Stack :",
    experience: {
      title: "Expérience",
      items: [
        {
          kind: "job",
          id: "edgd",
          title: "Développeur IT automatisation, alternance",
          org: "EDGD Conseil",
          dates: "Depuis juillet 2025",
          bullets: [
            "Automatisation de processus avec n8n et Monday.",
            "Développement d'applications avec NestJS, React, Next.js, PostgreSQL et MySQL.",
            "Mise en production de ComparFacture, un comparateur de factures fournisseurs avec extraction par IA (Gemini), conteneurisé avec Docker et déployé par GitHub Actions.",
          ],
          stack: "NestJS, React, Next.js, PostgreSQL, MySQL, Docker, GitHub, n8n, Monday",
        },
        {
          kind: "products",
          id: "produits",
          title: "Produits et automatisations",
          items: [
            {
              id: "relanceo",
              text: "Relanceo, SaaS de suivi de factures et de relance des impayés pour TPE et indépendants, en ligne sur relanceo.cloud. Conception, développement et déploiement.",
              stack: "React, TypeScript, Node.js, Fastify, PostgreSQL, Docker",
              dates: "Depuis septembre 2026",
            },
            {
              id: "n8n",
              text: "Automatisations n8n et IA pour mes propres outils : publication de blog, recaps manga en vidéo, pipeline éditorial.",
              stack: "n8n, Gemini, Telegram, FFmpeg, Python",
            },
          ],
        },
        {
          kind: "job",
          id: "sklf-mobile",
          title: "Développeur d'application mobile, stage",
          org: "SKLF Group",
          dates: "Avril 2024 à juillet 2024",
          bullets: [
            "Conception et développement d'une application mobile de covoiturage avec React Native.",
            "Intégration de services via une API REST entre l'application et le serveur.",
            "Animation de formations à la création et à la gestion de sites WordPress.",
          ],
          stack: "React Native, API REST, WordPress, Git, GitHub, Postman, Figma",
        },
        {
          kind: "job",
          id: "sklf-web",
          title: "Développeur web, stage",
          org: "SKLF Group",
          dates: "Juillet 2023 à septembre 2023",
          bullets: [
            "Conception et développement d'une application web de préparation aux concours.",
            "Rédaction des spécifications fonctionnelles et techniques.",
            "Développement, avec l'équipe, du back end d'un micro-service de gestion des cours.",
          ],
          stack: "Angular, Spring Boot, MySQL, Git, GitHub, Figma",
        },
      ] as (CvJob | CvProducts)[],
      projectsLink: "Voir tous les projets",
    },
    education: {
      title: "Formation",
      items: [
        {
          id: "sup-de-vinci",
          title: "Master Développement Full stack",
          org: "Sup de Vinci, Nantes (alternance)",
          dates: "Depuis septembre 2025",
        },
        {
          id: "saint-jean",
          title: "Licence en informatique",
          org: "Institut Universitaire Saint Jean, Yaoundé (Cameroun)",
          dates: "Septembre 2021 à juillet 2024",
        },
      ] as CvEducation[],
    },
    skills: {
      title: "Compétences",
      groups: [
        { label: "Langages", tools: "TypeScript, JavaScript, Python" },
        { label: "Front", tools: "React, Next.js" },
        { label: "Mobile", tools: "React Native, Expo" },
        { label: "Back", tools: "Node.js, NestJS, Fastify, API REST" },
        { label: "Bases de données", tools: "PostgreSQL, MySQL" },
        { label: "Automatisation / IA", tools: "n8n, Monday, API Gemini, API Claude" },
        { label: "Infra et outils", tools: "Docker, Traefik, Git, GitHub, GitHub Actions, CI/CD" },
        { label: "Langues", tools: "Français et anglais : langues maternelles" },
      ] as StackGroup[],
    },
    github: "Mon activité sur GitHub",
  },
  blog: {
    meta: {
      title: "Blog Jack0237 : automatisation n8n, IA et développement web",
      description: "Blog de Jack0237 (Wilfried NGUEGUIM) : articles sur l'automatisation n8n, l'IA et le développement web.",
      ogDescription: "Articles sur l'automatisation, l'IA et le développement web, publiés par un workflow n8n.",
      ogAlt:
        "Blog Jack0237 : automatisation n8n, IA et développement web, avec la chaîne de publication Telegram, Gemini, API, lien",
    },
    /**
     * Texte alternatif de l'image de partage d'un article (opengraph-image.tsx), dans la langue de l'article ;
     * `{title}` = titre de l'article, coupé vers 70 caractères (CONTENT.md 10, validé le 2026-12-09).
     */
    articleOgAlt: {
      plain: "{title}, article du blog Jack0237 par Wilfried NGUEGUIM",
      cover: "{title}, article du blog Jack0237 par Wilfried NGUEGUIM, avec la couverture de l'article",
    },
    title: "Blog",
    intro:
      "Des articles sur l'automatisation, l'IA et le développement web. Je donne un sujet à un bot, Gemini rédige, je lis l'aperçu et je valide, puis un workflow n8n publie.",
    empty: "Aucun article publié pour le moment.",
    minRead: "min de lecture",
    readAria: "Lire l'article :",
    /** Mention affichée quand la langue de l'article diffère de celle de la page. */
    inLang: { fr: "en français", en: "en anglais" } as Record<Locale, string>,
    /** Lien de retour à la liste (flèche « ← » ajoutée par le composant, masquée aux lecteurs d'écran). */
    back: "Tout le blog",
    note: "Cet article a été rédigé par Gemini à partir d'un sujet que j'ai donné, puis publié par un workflow après ma validation.",
    process: "Voir comment fonctionne le blog automatique",
    /** Colonne de droite de l'article (bureau ; sous l'article sur mobile, sans le sommaire). */
    aside: {
      label: "Autour de l'article",
      toc: "Sommaire",
      tags: "Thèmes",
      share: "Partager",
      copy: "Copier le lien",
      copied: "Lien copié",
      related: "Autres articles",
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
      "Wilfried NGUEGUIM (Jack0237), full-stack developer and n8n freelancer: websites, web and mobile apps, AI automations. Relanceo is live. Projects and contact.",
    ogDescription: "Full-stack developer and n8n / AI automation. Projects, services and blog.",
    ogAlt:
      "Wilfried NGUEGUIM, full-stack and AI automation developer, next to a preview of the Relanceo dashboard (illustrative example)",
    breadcrumbHome: "Home",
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
  },
  newTab: "opens in a new tab",
  footer: {
    role: "Full-stack & AI automation developer",
    pages: "Pages",
    profiles: "Profiles",
    cvTitle: "Resume",
    cv: "Download my resume (PDF)",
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
              "I send a topic to a Telegram bot. Gemini writes the article, the bot sends me a preview, and I approve or reject it. Once approved, the workflow saves it to the site's database and the bot replies with the link.",
            note: "The posts in the Blog section below come in this way.",
            steps: ["Telegram", "Gemini", "Approval", "API", "Link"],
            diagramLabel:
              "Telegram message, article written by Gemini, approval on Telegram, saved through the site API, article link sent back.",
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
      empty: "No posts to show right now.",
    },
    contact: {
      title: "Let's talk",
      text: "Hiring, or have a project to start? Write to me: it helps to include the context, what you expect and the deadline if there is one.",
      cta: "Write to me",
      cv: "Download my resume",
      cvSuffix: " (PDF)",
      profilesLabel: "Profiles and email",
    },
  },
  contactDialog: {
    title: "Send me a message",
    intro: "Hiring, or got a project in mind? I read every message and reply by email.",
    close: "Close",
    formAria: "Contact form",
    name: { label: "Name" },
    email: { label: "Email" },
    message: {
      label: "Message",
      help: "Context, what you expect and the deadline if there is one.",
    },
    error: {
      nameRequired: "Enter your name.",
      emailRequired: "Enter your email address so I can reply.",
      emailInvalid: "This email address doesn't look right. Check that it looks like name@example.com.",
      messageRequired: "Write your message.",
      messageTooShort: "Your message is too short. Add a few more words (10 characters minimum).",
      messageTooLong: "Your message is too long. Please keep it to 5,000 characters or fewer.",
      network: "The message couldn't be sent. Try again in a moment, or write to me directly at {email}.",
      rateLimited:
        "Too many messages were sent in a short time. Wait a little before trying again, or write to me directly at {email}.",
    },
    submit: "Send",
    submitting: "Sending…",
    privacy:
      "Your details are only used to reply to you. Nothing is stored on this site; the message goes through an email delivery service before reaching my inbox.",
    success: {
      title: "Message sent",
      text: "Thank you. I'll reply by email at the address you gave.",
      close: "Close",
    },
  },
  projects: {
    meta: {
      title: "Projects by Wilfried NGUEGUIM: Relanceo and n8n automations",
      description:
        "Projects by Wilfried NGUEGUIM (Jack0237): Relanceo is live, n8n and AI automations, web and mobile apps, with their stack.",
      ogDescription: "Relanceo, n8n and AI automations, web and mobile apps: what I built and with what.",
      ogAlt:
        "Wilfried NGUEGUIM's projects: Relanceo, Manga Recap Studio, Mass Gain Tracker, Kibleo and Pacy Gaming Studio, with status",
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
          does: "I send a topic to a Telegram bot. Gemini writes the article, the bot sends me a preview, and I approve or reject it. Once approved, the workflow saves it through the site API and the bot replies with the link.",
          detail:
            "The workflow publishes by calling the same API that feeds this site. The posts in the Blog section come in this way.",
          steps: ["Telegram", "Gemini", "Approval", "API", "Link"],
          diagramLabel:
            "Telegram message, article written by Gemini, approval on Telegram, saved through the site API, article link sent back.",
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
  resume: {
    meta: {
      title: "Wilfried NGUEGUIM resume, full-stack developer",
      description:
        "Resume of Wilfried NGUEGUIM (Jack0237), full-stack developer: experience, education and skills in React, Node.js, React Native and n8n.",
      ogDescription: "Experience, education and skills of Wilfried NGUEGUIM, full-stack developer. Resume as a PDF.",
      ogAlt:
        "Resume of Wilfried NGUEGUIM, full-stack developer: work-study experience, Relanceo and a master's at Sup de Vinci",
    },
    title: "Resume",
    intro: "Full-stack and automation developer: my experience, education and skills, with the resume to download.",
    download: "Download my resume (PDF)",
    downloadSuffix: ", in English",
    stackLabel: "Stack:",
    experience: {
      title: "Experience",
      items: [
        {
          kind: "job",
          id: "edgd",
          title: "IT automation developer, work-study",
          org: "EDGD Conseil",
          dates: "Since July 2025",
          bullets: [
            "Process automation with n8n and Monday.",
            "Application development with NestJS, React, Next.js, PostgreSQL and MySQL.",
            "Took ComparFacture live, a supplier-invoice comparison tool with AI extraction (Gemini), containerised with Docker and deployed through GitHub Actions.",
          ],
          stack: "NestJS, React, Next.js, PostgreSQL, MySQL, Docker, GitHub, n8n, Monday",
        },
        {
          kind: "products",
          id: "produits",
          title: "Products and automations",
          items: [
            {
              id: "relanceo",
              text: "Relanceo, an invoice-tracking and late-payment reminder SaaS for small businesses and freelancers, live at relanceo.cloud. Design, development and deployment.",
              stack: "React, TypeScript, Node.js, Fastify, PostgreSQL, Docker",
              dates: "Since September 2026",
            },
            {
              id: "n8n",
              text: "n8n and AI automations for my own tools: blog publishing, manga recap videos, an editorial pipeline.",
              stack: "n8n, Gemini, Telegram, FFmpeg, Python",
            },
          ],
        },
        {
          kind: "job",
          id: "sklf-mobile",
          title: "Mobile app developer, internship",
          org: "SKLF Group",
          dates: "April 2024 to July 2024",
          bullets: [
            "Designed and built a carpooling mobile app with React Native.",
            "Integrated services through a REST API between the app and the server.",
            "Ran training sessions on building and managing WordPress websites.",
          ],
          stack: "React Native, REST API, WordPress, Git, GitHub, Postman, Figma",
        },
        {
          kind: "job",
          id: "sklf-web",
          title: "Web developer, internship",
          org: "SKLF Group",
          dates: "July 2023 to September 2023",
          bullets: [
            "Designed and built a web app for exam preparation.",
            "Wrote the functional and technical specifications.",
            "Built, with the team, the back end of a course-management microservice.",
          ],
          stack: "Angular, Spring Boot, MySQL, Git, GitHub, Figma",
        },
      ],
      projectsLink: "See all projects",
    },
    education: {
      title: "Education",
      items: [
        {
          id: "sup-de-vinci",
          title: "Master's in Full-stack Development",
          org: "Sup de Vinci, Nantes (work-study)",
          dates: "Since September 2025",
        },
        {
          id: "saint-jean",
          title: "Bachelor's in Computer Science",
          org: "Institut Universitaire Saint Jean, Yaoundé (Cameroon)",
          dates: "September 2021 to July 2024",
        },
      ],
    },
    skills: {
      title: "Skills",
      groups: [
        { label: "Languages", tools: "TypeScript, JavaScript, Python" },
        { label: "Front end", tools: "React, Next.js" },
        { label: "Mobile", tools: "React Native, Expo" },
        { label: "Back end", tools: "Node.js, NestJS, Fastify, REST API" },
        { label: "Databases", tools: "PostgreSQL, MySQL" },
        { label: "Automation / AI", tools: "n8n, Monday, Gemini API, Claude API" },
        { label: "Infra and tools", tools: "Docker, Traefik, Git, GitHub, GitHub Actions, CI/CD" },
        { label: "Spoken languages", tools: "French and English: native" },
      ],
    },
    github: "My activity on GitHub",
  },
  blog: {
    meta: {
      title: "Jack0237 blog: n8n automation, AI and web development",
      description: "Jack0237 blog by Wilfried NGUEGUIM: articles on n8n automation, AI and web development.",
      ogDescription: "Articles on automation, AI and web development, published by an n8n workflow.",
      ogAlt:
        "Jack0237 blog on n8n automation, AI and web development, with the publishing chain Telegram, Gemini, API, link",
    },
    articleOgAlt: {
      plain: "{title}, an article on the Jack0237 blog by Wilfried NGUEGUIM",
      cover: "{title}, an article on the Jack0237 blog by Wilfried NGUEGUIM, with the article cover",
    },
    title: "Blog",
    intro:
      "Articles on automation, AI and web development. I give a topic to a bot, Gemini writes it, I read the preview and approve it, then an n8n workflow publishes it.",
    empty: "No posts published yet.",
    minRead: "min read",
    readAria: "Read the article:",
    inLang: { fr: "in French", en: "in English" },
    back: "All posts",
    note: "This article was written by Gemini from a topic I gave, then published by a workflow once I approved it.",
    process: "See how the self-publishing blog works",
    aside: {
      label: "About this article",
      toc: "Contents",
      tags: "Topics",
      share: "Share",
      copy: "Copy link",
      copied: "Link copied",
      related: "More articles",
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
