import type { Accent, YearId } from './courses'

export interface Tip {
  id: string
  title: string
  content: string
}

export interface YearTips {
  id: YearId
  label: string
  tagline: string
  accent: Accent
  tips: Tip[]
}

/**
 * Conseils par année — volontairement vides pour le moment.
 * Ajouter un objet Tip dans `tips` suffit pour alimenter la page.
 */
export const tipsByYear: YearTips[] = [
  {
    id: '1A',
    label: 'Première année',
    tagline: 'Conseils pour bien démarrer.',
    accent: 'cyan',
    tips: [],
  },
  {
    id: '2A',
    label: 'Deuxième année',
    tagline: 'Conseils pour l’approfondissement.',
    accent: 'coral',
    tips: [],
  },
  {
    id: '3A',
    label: 'Troisième année',
    tagline: 'Conseils pour les enseignements avancés et les projets.',
    accent: 'rose',
    tips: [],
  },
]
