export type YearId = '1A' | '2A' | '3A'

export type Accent = 'cyan' | 'coral' | 'rose'

export type ResourceKind = 'pdf' | 'link' | 'video' | 'other'

export interface Resource {
  id: string
  title: string
  kind: ResourceKind
  url: string
  description?: string
}

export interface Subject {
  id: string
  name: string
  description?: string
  resources: Resource[]
}

export interface Year {
  id: YearId
  label: string
  tagline: string
  accent: Accent
  subjects: Subject[]
}

/**
 * Hiérarchie Année → Matières → Ressources.
 * Ajouter un objet Subject dans `subjects` suffit pour alimenter l'interface.
 */
export const years: Year[] = [
  {
    id: '1A',
    label: 'Première année',
    tagline: 'Les fondamentaux du tronc commun.',
    accent: 'cyan',
    subjects: [],
  },
  {
    id: '2A',
    label: 'Deuxième année',
    tagline: 'Approfondissement et spécialisation progressive.',
    accent: 'coral',
    subjects: [
      {
        id: 'web-api-aspnet-core',
        name: 'Web API ASP.NET Core',
        description: 'Fiche de révision sur les Web API ASP.NET Core.',
        resources: [
          {
            id: 'web-api-aspnet-core-fiche',
            title: 'Fiche de révision — Web API ASP.NET Core',
            kind: 'pdf',
            url: '/fiches/2A/web-api-aspnet-core.pdf',
            description: 'Cours, contrôleurs, routes et bonnes pratiques.',
          },
        ],
      },
      {
        id: 'solid',
        name: 'SOLID',
        description: 'Fiche de révision sur les principes SOLID.',
        resources: [
          {
            id: 'solid-fiche',
            title: 'Fiche SOLID',
            kind: 'pdf',
            url: '/fiches/2A/solid.pdf',
            description: 'Les cinq principes de conception orientée objet.',
          },
        ],
      },
      {
        id: 'entity-framework-core',
        name: 'Entity Framework Core',
        description: 'Fiche de révision Entity Framework Core (C#).',
        resources: [
          {
            id: 'entity-framework-core-fiche',
            title: 'Révisions Entity Framework Core (C#)',
            kind: 'pdf',
            url: '/fiches/2A/entity-framework-core.pdf',
            description: 'DbContext, migrations, LINQ et relations.',
          },
        ],
      },
    ],
  },
  {
    id: '3A',
    label: 'Troisième année',
    tagline: 'Enseignements avancés et projets.',
    accent: 'rose',
    subjects: [],
  },
]

export function getYear(id: YearId): Year | undefined {
  return years.find((year) => year.id === id)
}

export function countResources(year: Year): number {
  return year.subjects.reduce((total, subject) => total + subject.resources.length, 0)
}
