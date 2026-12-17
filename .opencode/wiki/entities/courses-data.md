---
title: Données des cours (src/data/courses.ts)
tags: [data, typescript, courses]
sourceRefs: [src/data/courses.ts]
lastReviewed: 2026-12-17
---

# Données des cours

Les données sont séparées de la présentation dans `src/data/courses.ts`.

## Modèle

```ts
type YearId = '1A' | '2A' | '3A'
type Accent = 'cyan' | 'coral' | 'rose'
type ResourceKind = 'pdf' | 'link' | 'video' | 'other'

interface Resource { id: string; title: string; kind: ResourceKind; url: string; description?: string }
interface Subject { id: string; name: string; description?: string; resources: Resource[] }
interface Year { id: YearId; label: string; tagline: string; accent: Accent; subjects: Subject[] }
```

## Contenu actuel

`years` contient **trois années** (1A cyan, 2A corail, 3A rose) avec **`subjects: []`** — aucune matière fictive, conformément à la demande.

Helpers : `getYear(id)`, `countResources(year)`.

## Ajouter une matière

Insérer un objet `Subject` dans `year.subjects`. L'UI s'adapte automatiquement :
- l'accordéon [[concepts/year-accordion]] remplace l'`EmptyState` par une liste de `<details>` (nom + description + ressources) ;
- le compteur « N matière(s) » remplace « Bientôt disponible ».

## Voir aussi

- [[entities/routing-pages]]
- [[concepts/year-accordion]]
