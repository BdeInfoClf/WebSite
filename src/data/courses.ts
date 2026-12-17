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
 * Les matières sont volontairement vides : ajouter un objet Subject
 * dans `subjects` suffit pour alimenter l'interface.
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
    subjects: [],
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
