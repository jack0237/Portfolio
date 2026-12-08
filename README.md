# Jack0237, portfolio de Wilfried NGUEGUIM

Site en ligne : **[jack0237.com](https://jack0237.com)** (version anglaise : [jack0237.com/en](https://jack0237.com/en))

Portfolio de développeur full-stack et automatisation IA : projets (dont Relanceo), CV, blog et contact.

## Stack

- Next.js (App Router) et React, en TypeScript
- CSS maison (tokens dans `src/app/tokens.css`)
- Hébergement sur Vercel, déploiement automatique depuis `master`
- Blog alimenté par une API dédiée, avec régénération incrémentale (ISR)
- Formulaire de contact envoyé par Resend (`src/app/api/contact/route.ts`)

## Lancer en local

```bash
npm install
npm run dev
```

Variables d'environnement : voir `.env.example`. Aucune n'est nécessaire pour afficher le site ; `RESEND_API_KEY` sert à l'envoi du formulaire de contact.

## Documentation

Charte, contenus, SEO et audits dans [`docs/`](docs/).
