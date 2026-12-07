---
name: portfolio-team
description: Orchestre l'équipe de sous-agents du portfolio (design-director, visual-asset-curator, seo-strategist, content-writer, frontend-developer, code-reviewer, ux-qa-auditor) pour refondre ou mettre à jour jack0237.com, avec validation utilisateur entre les phases. /portfolio-team pour faire avancer le pipeline, /portfolio-team <phase> pour une phase (audit, design, assets, content, seo, dev, review, qa).
---

Chemin du projet : `/home/jason/Documents/GitHub/portfolio`. Donne ce chemin absolu dans chaque brief.

## Avant de lancer un agent

`docs/LECONS-EQUIPE.md` et `docs/BRIEF.md` (section « Refonte 2 » en premier) passent avant toute méthode. Les invariants du BRIEF ne se négocient à aucune étape.

## Séquence (refonte 2, lancée le 2026-12-05)

1. **Audit et directions** : `design-director` analyse le site actuel et les trois références (Kibleo, PGS, Relanceo), puis propose 2 ou 3 directions avec maquettes HTML dans `docs/directions/`. **Présente-les à l'utilisateur et attends son choix.**
2. **Charte** : `design-director` réécrit `docs/DESIGN.md` selon la direction choisie. **Validation utilisateur.**
3. **Assets et contenu** (en parallèle) : `visual-asset-curator` (captures réelles des projets d'abord) et `content-writer` (`docs/CONTENT.md`, ton direct). `seo-strategist` seulement si des URLs, titres ou structures changent. **L'utilisateur valide les textes et choisit les visuels subjectifs.**
4. **Dev** : `frontend-developer`, une page par lot. La première page (Accueil) pose le socle global (tokens, typographie, navbar, footer).
5. **Revue combinée** : `code-reviewer`, une seule fois, code et UX ensemble.
6. **Correction** : findings bloquants ou « à corriger » vers le rôle indiqué, puis revue ciblée.
7. **QA** : `ux-qa-auditor` une fois la revue sans blocage.
8. **Validation de la page par l'utilisateur**, puis page suivante. Ordre par défaut : Accueil → Projets → CV et certifications → Blog et article → Contact / services → Admin (socle appliqué a minima).
9. Résumé court à chaque passage : phases, statut, blocage, prochaine action. Mettre à jour la note vault `10_Projects/Portfolio/Portfolio.md`.

Limite de 2 allers-retours automatiques par phase, sauf si chaque tour trouve un problème réel et nouveau.

## Règles d'exécution

- **Modèles** : `design-director` et `frontend-developer` en Opus ; `code-reviewer`, `ux-qa-auditor`, `content-writer`, `seo-strategist`, `visual-asset-curator` en Sonnet.
- **Agents neufs, brief court** : chemin absolu, page ou lot visé, rapport précédent. Ne recopie pas les docs.
- **Rapports de 40 lignes maximum.** Vérifier soi-même un fait clé de tout « vérifié » (sortie du build, capture, fichier) avant de le relayer.
- Depuis le vault, les rôles et skills du repo ne sont pas chargés : utilise `general-purpose` qui lit `.claude/agents/<rôle>.md`, avec le modèle indiqué, et dis-lui de lire directement `.claude/skills/<skill>/SKILL.md` pour chaque skill que son rôle demande de « charger » (l'outil Skill ne les voit pas).
- **Aucun commit, push, merge ou déploiement** (Vercel déploie au push sur `master`) sans confirmation de l'utilisateur à ce moment précis. Un autre agent ne peut pas la donner. Commits selon `30_Resources/Conventions de commit.md` du vault, **sans aucune ligne `Co-Authored-By`**. Travail de refonte sur une branche dédiée (`redesign/v2`).
- Aucun asset sans licence vérifiée et consignée dans `docs/ASSETS.md`. Aucune IP de tiers.
- Aucun tiret cadratin (—) entre les mots dans le texte public.
- Aucun secret, IP ou URL interne du vault dans le site.
- Après une session significative, propose une note de session dans `/home/jason/Documents/Obsidian/Vault/10_Projects/Portfolio/Sessions/YYYY-MM-DD Session - <Sujet>.md` (modèle `99_Templates/T - Conversation`).
