---
title: Intégration du logo
tags: [logo, design, assets]
sourceRefs: [src/assets/logo.png, public/favicon.png, src/components/Navbar.tsx, src/components/Footer.tsx, src/pages/Home.tsx]
lastReviewed: 2026-12-17
---

# Intégration du logo

Source : `Logo_poitrine_V2.png` (773×960, RGBA mais fond blanc opaque) à la racine.

## Traitement

1. Flood-fill du blanc depuis les bords (alpha progressif sur 18 niveaux) — les zones blanches intérieures sont conservées.
2. Recadrage sur le contenu avec 16 px de marge → `src/assets/logo.png` (718×827).
3. Favicon carré 256 px sur fond `#070b12` → `public/favicon.png`.

Le dessin n'est ni redessiné ni déformé ; seuls fond et cadre sont adaptés au thème sombre.

## Palette extraite

- Cyan `#68e0e0` (dominant) et teal `#40d0b0`
- Corail `#f88858`
- Rose clair `#f8a8a8`
- Traces sombres `#300808`

Ces couleurs alimentent les tokens de [[concepts/theme-tailwind-v4]].

## Utilisation dans l'UI

- `Navbar` : logo h-10 + wordmark « Ressources étudiantes ».
- `Home` : logo dans un panneau décoratif (grille + dégradé cyan) avec `animate-drift`, `drop-shadow` discret.
- `Footer` : logo h-9 décoratif (alt vide).
- `object-contain` partout pour préserver les proportions (ex. nav 34,7×40 px).

## Voir aussi

- [[entities/site-bde-info]]
