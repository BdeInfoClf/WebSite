---
title: site-bde-info — Vue d'ensemble
tags: [project, react, vite, tailwind, vercel]
sourceRefs: [package.json, vite.config.ts, vercel.json, README.md, index.html]
lastReviewed: 2026-12-17
---

# site-bde-info

Site étudiant de ressources pédagogiques. Thème sombre, accents turquoise/corail/rose inspirés du logo, esthétique cyber maîtrisée.

## Stack

- React 19 + TypeScript (strict), Vite 8, `@vitejs/plugin-react`
- Tailwind CSS v4 via le plugin `@tailwindcss/vite` (pas de `tailwind.config.js`, thème en CSS — voir [[concepts/theme-tailwind-v4]])
- `react-router-dom` 7 (`BrowserRouter`)
- `lucide-react` pour les icônes

## Scripts

| Script | Commande |
| --- | --- |
| `dev` | `vite` |
| `build` | `tsc -b && vite build` |
| `preview` | `vite preview` |

## Structure

```text
src/
├── assets/logo.png          # logo détouré ([[concepts/logo-integration]])
├── components/
│   ├── Navbar.tsx           # nav sticky, liens Accueil/Cours, CTA cours, menu mobile
│   ├── Footer.tsx
│   ├── YearAccordion.tsx    # carte année dépliable ([[concepts/year-accordion]])
│   └── EmptyState.tsx       # état vide réutilisable (icône + titre + description)
├── data/courses.ts          # [[entities/courses-data]]
├── pages/
│   ├── Home.tsx             # landing page
│   └── Courses.tsx          # « Ressources pédagogiques »
├── App.tsx                  # layout + routes + ScrollToTop
├── main.tsx                 # StrictMode + BrowserRouter
└── index.css                # @import "tailwindcss" + @theme + keyframes
```

## Déploiement

- `vercel.json` : rewrites SPA `/(.*)` → `/index.html` (nécessaire pour React Router).
- `.gitignore` : `node_modules`, `dist`, `.env*`, `.vercel`, etc.
- Aucune variable d'environnement ni clé API.
- `index.html` : `lang="fr"`, meta description, `theme-color`, favicon `/favicon.png`, polices Google (Inter + Space Grotesk).

## Voir aussi

- [[entities/routing-pages]]
- [[concepts/theme-tailwind-v4]]
