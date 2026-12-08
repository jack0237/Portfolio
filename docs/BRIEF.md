# Brief de refonte du portfolio

Source de vérité des choix de l'utilisateur. Tous les agents de l'équipe lisent ce fichier avant d'agir. Décisions prises le 2026-09-25, révisées le 2026-12-05 (section « Refonte 2 » ci-dessous, prioritaire en cas de conflit).

## Refonte 2 (2026-12-05) : moins « IA », niveau professionnel

**Demande de l'utilisateur** : « rendre le portfolio moins IA » et lui donner une interface professionnelle, au niveau de ses sites **Kibleo**, **Pacy Gaming Studio (PGS)** et **Relanceo**.

**Ce qui est rouvert** : toute la direction visuelle validée en septembre (ambiance « Expédition cinématique », mot géant « NGUEGUIM », relief 3D topographique, italique serif de « voix », accent braise, scènes épinglées au défilement, onglet « Me contacter » vertical, cyan sur noir). Elle est implémentée sur l'Accueil et c'est précisément elle qui fait « généré par IA ». Les sections « Direction visuelle » et « Choix d'assets » plus bas ne font donc plus foi.

**Ce qui reste valable** : objectifs, identité, profils, langue (FR à `/`, EN à `/en`), Next.js, pages, projets phares, services, structure de l'Accueil (à réexaminer, pas imposée), règles de contenu.

**Marqueurs « IA » relevés sur l'Accueil actuel** (à ne pas reproduire, liste non exhaustive) :
- mot géant pleine largeur et titres en capitales condensées partout (« SERVICES ») ;
- citation en italique serif entre guillemets comme « voix personnelle » ;
- micro-étiquettes monospace en capitales (« ÉTAPE 01 », « 01 / 06 »), cartes numérotées 01/02/03 ;
- décor de grille : lignes verticales, croix « + » aux coins, connecteurs à points ;
- néon cyan sur noir, paysage 3D « cinématique », scènes épinglées au défilement ;
- onglet flottant vertical coloré ;
- slogans courts et sentencieux (« Ce que je livre tourne en production », « Dites-moi ce qui vous ralentit, on part de là »).

**Références de qualité (internes)** : ce qui rend Kibleo, PGS et Relanceo professionnels est à analyser par `design-director` dans leurs dépôts locaux :
- Kibleo : `/home/jason/Documents/GitHub/kibleo` (charte `docs/MARQUE.md`, dossier `brand/`, site public dans le code) ;
- PGS : `/home/jason/Documents/GitHub/pacy-gaming-studio` (`docs/BRIEF.md`, `docs/MAQUETTE-ACCUEIL.md`, captures `docs/captures/`) ;
- Relanceo : `/home/jason/Documents/GitHub/relanceo` (charte `docs/BRAND.md`, landing `apps/landing/`) et en ligne sur https://relanceo.cloud/.
Le point commun attendu : une charte écrite d'abord (positionnement, « ce que la marque n'est pas », palette courte avec un accent rare, typographie argumentée), une mise en page sobre et lisible, de vraies captures de produits, aucun effet sans fonction.

**Décisions du 2026-12-05 (après la phase 1)** :
- Direction **A « Produit clair »** choisie (`docs/directions/a-produit.html`) : fond clair, accent cobalt `#2846C4` rare, Mona Sans seule, aucune animation, la vraie capture du produit comme image principale. La rigueur de C (« Index ») peut servir aux pages CV et article.
- En-tête : **« Jack0237 » seul** ; le nom complet reste le titre du hero.
- Questions encore ouvertes : capture du tableau de bord Relanceo avec un compte de démonstration, slogan de remplacement à valider, captures réelles des workflows n8n à la place des schémas.

**Retour utilisateur du 2026-12-05 sur le lot 1 (Accueil A)** : « le site ressemble fortement aux anciens sites sans CSS, trop fade, presque pas de couleurs, on dirait qu'aucune charte graphique n'a été choisie ». La règle « accent < 1 % de la page » et le tout-blanc-gris ont produit une maquette fil de fer, pas une marque. **Correction attendue** : une vraie charte avec de la couleur assumée (couleur de marque présente en surfaces, pas seulement sur deux boutons), du contraste entre sections, une identité reconnaissable au premier coup d'œil, tout en restant loin des marqueurs « IA » listés plus haut. Sobre ne veut pas dire incolore : Kibleo, PGS et Relanceo ont chacun une couleur forte qui porte la marque.

**Choix du 2026-12-05 parmi les chartes colorées (`docs/directions/v2-couleur/`)** : mélange. **Hero et section Projets disposés comme A « Cobalt plein »** (hero pleine largeur coloré, carte Relanceo blanche qui chevauche le bas du hero). **Tout le reste disposé comme C « Jaune signal »**, et **couleurs + typographie de C** sur toute la page (jaune `#FFD43B`, encre `#16140F`, papier `#F7F5EE`, Bricolage Grotesque pour les titres, Mona Sans pour le texte, logo touche « J »). Remplace la direction A « Produit clair » pour la charte ; l'absence d'animation reste.

**Accueil validé par l'utilisateur le 2026-12-05** (charte Jaune signal, stack et lien Relanceo sous la capture).

**Lot 2 Projets, décisions du 2026-12-05** : « Autres projets » = **Manga Recap Studio, Mass Gain Tracker, Kibleo, Pacy Gaming Studio** (en plus de Relanceo et des automatisations n8n, Ad Studio sans nom de client). La liste est **gérée dans le code** (textes FR/EN versionnés, comme Relanceo), pas dans la collection `projects` de l'API (vide). Après les textes (CONTENT §6) :
- **Kibleo** est lié à https://kibleo.com/, statut « En production, pilote », sans EDGD ni clients.
- **PGS** est présenté avec sa capture, légende « maquette locale, site non publié », statut « en développement ».
- **Mass Gain Tracker** et **Manga Recap Studio** n'ont pas d'image pour l'instant.
- La description d'**Ad Studio** est confirmée exacte.
- Autres points de CONTENT §6 tranchés par défaut :
  - le paragraphe Relanceo sur l'isolation des données est gardé ;
  - le blog est décrit sans relecture ;
  - Mass Gain est en « test interne Google Play » ;
  - Flux est archivé.

**Projets validé par l'utilisateur le 2026-12-05.**

**Lot 3 CV, décisions du 2026-12-05** :
- Les collections `experiences`, `skills` et `certifications` de l'API sont **vides**. Comme Projets, le contenu du CV est **géré dans le code** (textes FR/EN versionnés), plus lu dans l'API.
- Le PDF actuel (`public/CV-Wilfried-NGUEGUIM.pdf`) est **périmé** : objectif « alternance rentrée 2025 », e-mail faux (`jasonnguegum@`), langues inversées, rien sur Relanceo ni n8n. Il sera **régénéré à partir du contenu validé de la page**, dans la charte, en **FR et en EN** (deux fichiers). Le téléphone reste uniquement dans le PDF, jamais sur la page.
- Situation : **alternance en cours chez EDGD Conseil depuis juillet 2025** (nommable sur le CV ; Master Sup de Vinci Nantes depuis septembre 2025). Automatisation avec n8n et Monday ; dev en NestJS, React, Next.js, PostgreSQL, MySQL, Docker, GitHub. L'utilisateur **n'est plus en recherche d'alternance** : pas de bio sur la page.
- Formation : CESI Toulouse retiré (diplôme non obtenu). Section « Formation » ajoutée entre Expérience et Compétences.
- Compétences : **écosystème JS** uniquement (Java, Spring Boot, Angular retirés). Langues : français et anglais, toutes deux maternelles.
- Rubrique « Produits et automatisations » (Relanceo depuis septembre 2026, n8n) séparée de l'emploi. PDF : `CV-Wilfried-NGUEGUIM.pdf` (FR) et `Resume-Wilfried-NGUEGUIM-EN.pdf` (EN).
- **Textes du lot 3 (CONTENT §7) validés par l'utilisateur le 2026-12-05**, avec Python dans les compétences et ComparFacture nommé dans la puce EDGD.
- **Page CV validée par l'utilisateur le 2026-12-05** (stack sous chaque poste, diplôme en h3 et école dessous, date de Relanceo avant le texte en mobile). PDF FR et EN régénérés le 2026-12-05 depuis la page (`scripts/cv-pdf.mjs`), une page A4 chacun, **sans téléphone** (aperçus validés tels quels par l'utilisateur ; pour l'ajouter : `CV_PHONE="…" node scripts/cv-pdf.mjs`, jamais dans le code).

**Lot 4 Blog et article, décisions du 2026-12-05** (textes CONTENT §8, recommandations par défaut acceptées par l'utilisateur) :
- Mention « sans relecture » gardée : une phrase dans la bande de `/blog` et une note de fin d'article (avec lien vers le procédé sur la page Projets).
- Un article sans champ `lang` est traité comme **français** (le prompt n8n est en français), plus comme anglais.
- Tags et « eyebrow » non affichés (restent dans le JSON-LD).
- Article introuvable : 404 générique (refaite au lot 5).
- État « erreur de l'API » de CONTENT 8.4 **non implémenté** (décision de l'orchestrateur après la revue du lot 4) : une API en panne au build donne la liste vide, et en régénération ISR la dernière version en cache reste servie.
- **Blog et article validés par l'utilisateur le 2026-12-06**, avec les choix du lot : cadre de l'article toujours en français (URL unique), tableaux à filets, puces carrées, h4 en Mona 600, couverture 16/9 seulement si vraie image, visuels de repli supprimés, `src/proxy.ts` sur `/blog/*`. Longueur des titres (QA Q4-02) traitée dans la tâche n8n.
- **Workflow n8n, tâche séparée après le lot 4** : l'export du vault (mai 2026) écrit encore dans Firestore, impose des titres en majuscules et n'écrit ni `lang` ni date ISO. Vérifier d'abord le workflow déployé ; toute modification du serveur sur confirmation de l'utilisateur.
- **Aucune certification** : la section est masquée tant qu'il n'y en a pas ; `/certifications` redirige alors vers `/resume`.
- Page EN traduite (`/en/resume`) + PDF anglais.

**Popup de contact, décisions du 2026-12-06** (demande de l'utilisateur après validation du lot 4) :
- Les boutons de contact ouvrent une **popup avec un formulaire** (nom, e-mail, message). Remplace la décision « sans formulaire » de DESIGN 6.6.
- Envoi par une **route Next.js sur Vercel** (`/api/contact`) vers la boîte de l'utilisateur via un service d'envoi (Resend, appelé en HTTP, clé en variable d'environnement Vercel). **Rien sur le serveur OVH ni dans n8n.** Réponse au visiteur par « Répondre » (`reply_to` = e-mail du visiteur).
- Anti-spam simple : champ piège invisible, délai minimal de remplissage, longueurs bornées. Pas de captcha tiers.
- Le lien **Contact quitte la navigation** (desktop et menu mobile). La section « Parlons-en » de l'Accueil **reste**, son bouton principal ouvre la popup. Le lien Contact du pied de page ouvre aussi la popup. L'adresse e-mail reste écrite en clair (section, pied de page, CV).
- Sans JavaScript, les boutons gardent un lien de repli (section Contact de l'Accueil ou `mailto:`). Sans clé d'envoi configurée ou en cas d'échec, la popup affiche l'adresse e-mail en repli.

- **Popup de contact validée par l'utilisateur le 2026-12-07** (QA « Popup de contact » d'AUDIT : PRÊT ; QC-01, QC-03 et QC-04 acceptés tels quels, QC-02 corrigé).
- **Textes de la popup validés par l'utilisateur le 2026-12-06** (CONTENT §9) : aucun délai de réponse annoncé ; pas de page de politique de confidentialité, la phrase sous le bouton suffit. Envoi : compte Resend gratuit de l'utilisateur (sans domaine vérifié, envoi vers l'adresse du compte), clé posée par l'utilisateur dans Vercel.

**Logo, demande du 2026-12-07** : l'utilisateur veut un logo « simple et pro » comme ceux de Relanceo (`relanceo/brand/`), Kibleo (`kibleo/brand/logo/`) et PGS (`pacy-gaming-studio/brand/v3/`), à la place de la touche de clavier « J » (DESIGN §7). Décisions : le logo porte **Jack0237** (symbole construit sur le « J » + nom) ; il garde les couleurs **Jaune signal** (jaune `#FFD43B`, encre `#16140F`, papier `#F7F5EE`). Méthode : skill `logo-design` (copie dans `kibleo/.claude/skills/logo-design/`). Le workflow n8n est mis de côté à la demande de l'utilisateur (2026-12-07). **Concept retenu par l'utilisateur le 2026-12-07 : B « Bloc »** (`docs/directions/logo/`) : le J géométrique remplit un carré à un seul coin arrondi, remplace la première lettre du nom (« Jack0237 » d'un seul mot) et sert seul de favicon et d'avatar. **Kit final validé par l'utilisateur le 2026-12-07** (`docs/directions/logo/kit/`, DESIGN §7) ; images OG à refaire dans la nouvelle charte avec le logo.

**SEO, décisions du 2026-12-08** (plan `docs/SEO.md` 6, mis en oeuvre en 6.7) :
- **Textes de SEO 6.3 validés tels quels**, FR et EN : description de l'Accueil, titles Projets et Blog, description du Blog (reportés dans `docs/CONTENT.md`).
- **`/blog` et `/en/blog` en `noindex, follow` tant qu'aucun article n'est publié** ; ils redeviennent indexables d'eux-mêmes avec le premier article et n'entrent au sitemap qu'à ce moment.
- **CV PDF laissés indexables** (pas de `X-Robots-Tag`).
- **Pas d'e-mail dans le JSON-LD `Person`** (le téléphone n'y figure jamais).
- Vérification Search Console et Bing : par DNS de préférence ; balise HTML possible en repli via `GOOGLE_SITE_VERIFICATION` et `BING_SITE_VERIFICATION` (jetons fournis par l'utilisateur, jamais dans le code).

**Données** : Firebase est abandonné depuis le 2026-09-27. Le site lit l'API auto-hébergée `https://api.jack0237.com` (repo `portfolio-api`, voir `docs/MIGRATION.md`). Les mentions de Firebase plus bas sont historiques.

## Objectifs
- Vitrine / personal branding (blog vivant, projets).
- Mettre en avant ses produits (SaaS).
- Trouver un emploi (recruteurs, équipes tech).
- Disponibilité (2026-09-25) : **CDI et freelance**, les deux.

## Identité
- Nom : **Wilfried NGUEGUIM**, pseudo **Jack0237** (par défaut : nom en titre, Jack0237 comme signature/marque).
- Titre : **Dev full-stack & automatisation IA**.
- Photo : on garde `src/Assets/profile.jpg` pour l'instant (remplaçable plus tard).
- Profils : GitHub https://github.com/jack0237 · LinkedIn https://www.linkedin.com/in/ngueguim-wilfried/ · X https://x.com/Jason_0237 (compte X confirmé par l'utilisateur)
- Moyen de contact (2026-09-25) : **e-mail jasonngueguim@gmail.com** et téléphone (numéro fourni par l'utilisateur, non stocké ici ; **pas affiché sur le site**, uniquement sur le CV (option 1, validé le 2026-09-25)).
- Relanceo : site public https://relanceo.cloud/ (détails dans le vault, `30_Resources/Relanceo.md`), aucun résultat chiffré à publier.
- Automatisations : l'utilisateur n'a pas de choix à proposer (2026-09-25) ; **3 cartes validées** : blog automatique, recaps manga, Flux (2026-09-25).

## Direction visuelle
- Garder l'esprit actuel (sombre, tech, touches de cyan), en beaucoup plus soigné et sans aspect template.
- **Ambiance choisie le 2026-09-25 : C « Expédition cinématique »** (voir `docs/MOODBOARD.md`), avec deux éléments de B « Grand titre éditorial » : un mot en très grand dans le hero, et une italique serif pour la voix personnelle.
- Mot géant du hero : choix délégué à l'équipe design (à justifier dans `docs/DESIGN.md`).
- Accent : le cyan reste l'accent principal ; un second accent est autorisé s'il est parfaitement intégré (rôle précis, usage limité, contraste vérifié).
- Direction détaillée **validée le 2026-09-25** dans `docs/DESIGN.md` (mot géant « NGUEGUIM », portrait détouré, accent braise pour le contact, Lenis sur desktop, interrupteur « Réduire les animations »). Stack : **Next.js** validé.
- Typographie : **remplacer Space Grotesk** par une police de meilleure qualité (choix argumenté par l'équipe design).
- Sites aimés par l'utilisateur : https://moneyincheck.org/ et https://white-desert.com/ (à analyser : ce qui plaît probablement, et comment le transposer à un portfolio dev sombre et tech).

## Langue
Bilingue FR/EN avec sélecteur. **Français par défaut à `/`, anglais sous `/en`** (validé le 2026-09-25).

## Technique
- Nouvelle base moderne (choix du framework à recommander, argumenté, avant de décider).
- **Firebase conservé** (Firestore blog + projets, Storage, Auth admin) : le workflow n8n de publication du blog ne doit pas être cassé.
- **Blog** : `blog.jack0237.com` redirigé (301/308) vers `jack0237.com/blog`, adresse de référence unique (validé le 2026-09-25, à faire avec la migration Next.js).
- **Meta du template corrigées sur le site CRA actuel** : commit `e2675a4` poussé le 2026-09-25 (title, description, OG/Twitter, JSON-LD Person/WebSite, image `public/og-image.jpg`, manifest).

## Pages du nouveau site
Accueil, Projets, CV + Certifications, Blog, Contact / services. (Admin conservé pour la gestion.)
Refonte **page par page**, en commençant par l'Accueil ; page suivante uniquement après validation.

## Projets phares
- Relanceo (SaaS relance de factures TPE).
- Automatisations n8n / IA (pipeline manga TikTok, Flux, blog automatique, Ad Studio). Ad Studio montrable publiquement **sans jamais citer le nom du client**.

## Services proposés
- Sites et applis web.
- Applis mobiles.
- Automatisations n8n / IA.

## Page d'accueil (structure validée)
1. **Hero** : nom + Jack0237, titre, phrase de valeur, 2 CTA (« Voir mes projets », « Me contacter »), photo discrète, sélecteur FR/EN. Pas de préchargeur ni d'effet machine à écrire.
2. **Projets phares** : Relanceo en grand (problème, capture, stack, lien prod), 2 ou 3 automatisations en plus petit, lien vers Projets.
3. **Services** : 3 cartes courtes, lien vers Contact / services.
4. **Stack** : rangée compacte de logos groupés par domaine. Pas de barres de pourcentage.
5. **Derniers articles** : 3 derniers articles du blog (Firestore).
6. **Appel final** : invitation, liens sociaux, bouton contact, « Télécharger mon CV ».

Déplacés : bio longue et calendrier GitHub vers la page CV. Particules supprimées ou fortement adoucies selon l'ambiance choisie.

## Règles
- Aucun tiret cadratin (—) entre les mots dans le texte public.
- Aucun chiffre, client ou témoignage inventé.

## Choix d'assets (2026-09-25)
- Portrait : **B, couleur désaturée** (`docs/assets-staging/portrait/portrait-desature-*`).
- **Mise à jour 2026-09-25 : portrait retiré du hero** à la demande de l'utilisateur (photo jugée pas assez bonne). À remplacer par un visuel 3D ou plus attrayant : candidats en préparation, choix utilisateur. L'image de partage social (OG) garde la photo pour l'instant.
- **Retour utilisateur 2026-09-25 : le fond du hero n'est pas assez vivant ni impactant.** Le visuel de remplacement et le fond doivent former une seule scène plein écran, vivante (profondeur, mouvement continu discret, lumière), sans nuire à la lisibilité.
- **Visuel du hero choisi le 2026-09-25 : A « Relief topographique »** (`docs/assets-staging/hero-visual/relief/`), sur recommandation de l'orchestrateur. À réécrire en maillage 3D performant (cible 1 à 3 ms par image) ; poster fixe sur mobile, appareils modestes et mode réduit. Remplace le fond de brume actuel.
- Fond du hero : **A, brume basse** (`mist-poster-basse-*`).
- Favicon : **A, « J. »** (`favicon-j-*`).
