# Site étudiant — Ressources pédagogiques

Site web moderne (thème sombre, accents cyan/corail/rose inspirés du logo) pour consulter les ressources pédagogiques par **année → matière**.

Les ressources proviennent de dons des étudiants des années passées, afin d'aider les nouveaux étudiants dans leurs études. Les dons doivent provenir de notes prises en cours et ne doivent pas être générés par IA à partir de supports de cours qui ne le permettent pas. Le site est entretenu par les membres de l'association étudiante.

## Stack

- [React 19](https://react.dev/) + TypeScript
- [Vite](https://vite.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/) (plugin `@tailwindcss/vite`)
- [React Router](https://reactrouter.com/) (navigation Accueil / Cours)
- [Lucide React](https://lucide.dev/) (icônes)

## Prérequis

- Node.js 20+ et npm

## Installation

```bash
npm install
```

## Développement

```bash
npm run dev
```

Le serveur démarre sur `http://localhost:5173`.

## Build de production

```bash
npm run build
npm run preview
```

Le build est généré dans `dist/`.

## Structure du projet

```text
src/
├── assets/
│   └── logo.png            # logo (fond transparent, non déformé)
├── components/
│   ├── Navbar.tsx          # navigation commune + menu mobile
│   ├── Footer.tsx
│   ├── LibraryShelf.tsx    # rayon de bibliothèque (année) + livres = matières
│   ├── PdfReader.tsx       # lecteur PDF intégré (pdf.js, chargé à la demande)
│   ├── AccordionCard.tsx   # carte dépliable générique (page Conseils)
│   └── EmptyState.tsx      # état vide réutilisable
├── data/
│   ├── courses.ts          # données Année → Matières → Ressources
│   └── tips.ts             # conseils par année (vides pour l'instant)
├── lib/
│   └── accents.ts          # classes Tailwind par accent (cyan / coral / rose)
├── pages/
│   ├── Home.tsx            # landing page (carnet + 3 étapes) + FAQ
│   ├── Courses.tsx         # bibliothèque dynamique (recherche, filtre année)
│   └── Tips.tsx            # page « Conseils par année »
├── App.tsx
├── main.tsx
└── index.css               # thème Tailwind (couleurs, polices, animations)
public/
├── favicon.png
└── fiches/
    └── 2A/                 # PDF des fiches 2A (web-api-aspnet-core, solid, entity-framework-core)
```

## Lecteur PDF intégré

Les ressources de type `pdf` s'ouvrent dans une modale (`src/components/PdfReader.tsx`) sans quitter la page : navigation page précédente/suivante (boutons et flèches clavier), zoom, téléchargement, fermeture par `Échap` ou clic extérieur. Le lecteur s'appuie sur `pdfjs-dist` (worker copié automatiquement par Vite) et n'est chargé qu'à la première ouverture d'un PDF (`React.lazy`).

La recherche de la page Cours porte sur le nom et la description des matières ainsi que sur les titres et descriptions des ressources.

## Ajouter des matières et des ressources

Toutes les données sont dans `src/data/courses.ts`. Chaque année possède un tableau `subjects` (vide par défaut). Pour ajouter une matière :

```ts
{
  id: 'maths',
  name: 'Mathématiques',
  description: 'Cours et exercices.',
  resources: [
    { id: 'maths-ch1', title: 'Chapitre 1 — Suites', kind: 'pdf', url: 'https://…' },
  ],
}
```

L'interface (accordéon, compteurs, liste des ressources) se met à jour automatiquement.

Les conseils par année se gèrent de la même façon dans `src/data/tips.ts` (tableau `tips`).

Sur la page Cours, dès qu'une année contient des matières, elles apparaissent comme des livres sur le rayon : un clic ouvre la fiche (description + ressources), et la recherche / le filtre par année fonctionnent automatiquement.

## Déploiement (GitHub + Vercel)

1. Pousser le dépôt sur GitHub.
2. Sur Vercel : **New Project** → importer le dépôt.
3. Vercel détecte Vite automatiquement (`npm run build`, dossier `dist`).
4. `vercel.json` contient la réécriture SPA (`/(.*)` → `/index.html`) nécessaire à React Router.

Aucune variable d'environnement ni clé n'est requise.

## Identité visuelle

Le logo fourni (`Logo_poitrine_V2.png`) a été détouré (fond blanc retiré, sans altérer le dessin) puis recadré dans `src/assets/logo.png`. Un favicon est généré dans `public/favicon.png`. La palette du thème reprend les couleurs du logo :

| Rôle | Couleur |
| --- | --- |
| Accent principal (turquoise/cyan) | `#5ee0d8` / `#40d0b0` |
| Accent secondaire (corail) | `#f88858` |
| Détail (rose) | `#f8a8a8` |
| Contraste (bleu profond) | `#1d3f7a` |
| Fonds (noir bleuté) | `#060a11` → `#1a2433` |
| Textes | `#f2f5f4` → `#5f6b76` |
