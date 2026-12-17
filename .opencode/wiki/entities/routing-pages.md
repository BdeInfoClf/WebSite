---
title: Routing et pages
tags: [react-router, pages, navigation, a11y]
sourceRefs: [src/App.tsx, src/pages/Home.tsx, src/pages/Courses.tsx, src/components/Navbar.tsx]
lastReviewed: 2026-12-17
---

# Routing et pages

`src/App.tsx` définit le layout (`Navbar` + `main#contenu` + `Footer`) et les routes :

| Route | Page | Contenu |
| --- | --- | --- |
| `/` | `Home` | Landing : Hero (h1, badge, CTA « Accéder aux cours », logo animé), section « Une plateforme pensée pour tes études » (3 features), CTA final. |
| `/cours` | `Courses` | Titre « Ressources pédagogiques », description, 3 `YearAccordion` (1A/2A/3A), 1A ouverte par défaut. |
| `*` | `Home` | Fallback. |

## Détails

- `ScrollToTop` remonte la fenêtre à chaque changement de `pathname`.
- Classe `.page-enter` sur chaque page : `fade-up` 0,45 s.
- Lien d'évitement « Aller au contenu » (`sr-only` focus visible) vers `#contenu`.
- `Navbar` : sticky, logo à gauche, liens `NavLink` avec état actif (soulignement cyan / fond cyan), CTA « Accéder aux cours », menu mobile `<button aria-expanded aria-controls="menu-mobile">` qui se ferme au changement de route.
- Responsive vérifié : 1280 px et 390 px sans débordement horizontal, 0 erreur console.

## Voir aussi

- [[concepts/year-accordion]]
- [[entities/site-bde-info]]
