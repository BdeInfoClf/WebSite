import type { Accent } from '../data/courses'

export interface AccentStyle {
  badge: string
  bar: string
  ring: string
  openBorder: string
  icon: string
}

/** Classes Tailwind par accent (évite les classes dynamiques non détectées par le scan). */
export const accentStyles: Record<Accent, AccentStyle> = {
  cyan: {
    badge: 'border-cyan-accent/25 bg-cyan-accent/10 text-cyan-accent',
    bar: 'bg-cyan-accent',
    ring: 'hover:border-cyan-accent/30',
    openBorder: 'border-cyan-accent/30',
    icon: 'text-cyan-accent',
  },
  coral: {
    badge: 'border-coral/25 bg-coral/10 text-coral',
    bar: 'bg-coral',
    ring: 'hover:border-coral/30',
    openBorder: 'border-coral/30',
    icon: 'text-coral',
  },
  rose: {
    badge: 'border-rose-soft/25 bg-rose-soft/10 text-rose-soft',
    bar: 'bg-rose-soft',
    ring: 'hover:border-rose-soft/30',
    openBorder: 'border-rose-soft/30',
    icon: 'text-rose-soft',
  },
}
