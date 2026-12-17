---
title: Thème Tailwind v4
tags: [tailwind, theme, design, colors]
sourceRefs: [src/index.css, index.html]
lastReviewed: 2026-12-17
---

# Thème Tailwind v4

Tailwind v4 sans fichier de config : `src/index.css` fait `@import "tailwindcss";` puis déclare un bloc `@theme`.

## Tokens

| Token | Valeur | Rôle |
| --- | --- | --- |
| `--color-ink-950/900/850/800/700/600` | `#060a11` → `#263347` | Surfaces sombres (noir bleuté → anthracite) |
| `--color-mist-50/200/300/400/500` | `#f2f5f4` → `#5f6b76` | Textes (blanc cassé → gris) |
| `--color-cyan-accent` | `#5ee0d8` | Accent principal |
| `--color-cyan-deep` | `#40d0b0` | Accent secondaire / dégradés |
| `--color-blue-deep` | `#1d3f7a` | Contraste |
| `--color-coral` | `#f88858` | Accent secondaire (2A) |
| `--color-rose-soft` | `#f8a8a8` | Détails (3A) |

Polices : `--font-sans` = Inter, `--font-display` = Space Grotesk (chargées via Google Fonts dans `index.html`).

Animations : `--animate-fade-up`, `--animate-fade-in`, `--animate-drift` (keyframes `fade-up`, `fade-in`, `drift`).

## Classes utilitaires custom

- `.panel` : `rounded-2xl border white/7% bg-ink-900/70 backdrop-blur-sm`
- `.panel-hover` : translation -0.5 + bordure cyan au hover
- `.grid-bg` : grille fine masquée en radial
- `.page-enter` : animation d'entrée de page

## Base

- `body` : fond `ink-950` + deux radial-gradients discrets, `background-attachment: fixed`.
- `:focus-visible` : outline cyan 2 px, offset 3 px.
- `@media (prefers-reduced-motion: reduce)` neutralise animations/transitions.

## Voir aussi

- [[concepts/logo-integration]]
- [[entities/site-bde-info]]
