---
title: Accordéon d'années (YearAccordion)
tags: [component, accordion, a11y, animation]
sourceRefs: [src/components/YearAccordion.tsx, src/pages/Courses.tsx, src/components/EmptyState.tsx]
lastReviewed: 2026-12-17
---

# YearAccordion

`src/components/YearAccordion.tsx` — carte dépliable d'une année (`Year`).

## Props

```ts
{ year: Year; open: boolean; onToggle: () => void }
```

`Courses.tsx` maintient un état `openYear: YearId | null` (défaut `'1A'`), exclusif : cliquer une année ouvre celle-ci et ferme l'autre.

## Anatomie

- Barre de couleur supérieure selon `year.accent` (`cyan` / `coral` / `rose`).
- `<button aria-expanded aria-controls="annee-1A">` : badge `1A`, label, tagline, compteur (« Bientôt disponible » ou « N matière(s) »), chevron rotatif.
- Zone pliante : `grid transition-[grid-template-rows]` → `grid-rows-[1fr]` / `grid-rows-[0fr]` + enfant `overflow-hidden` (anime sans hauteur fixe).
- Si `subjects.length === 0` : `EmptyState` (icône `FolderOpen`, « Les matières seront bientôt disponibles »).
- Sinon : `ul` de `<details>` par matière (nom + description + liens de ressources).

## Styles d'accent

`accentStyles: Record<Accent, { badge, bar, ring, openBorder, icon }>` — map typée pour éviter les classes dynamiques.

## Voir aussi

- [[entities/courses-data]]
- [[concepts/theme-tailwind-v4]]
