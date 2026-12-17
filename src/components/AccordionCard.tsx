import type { ReactNode } from 'react'
import { ChevronDown } from 'lucide-react'
import type { Accent } from '../data/courses'
import { accentStyles } from '../lib/accents'

interface AccordionCardProps {
  id: string
  badge: ReactNode
  title: string
  subtitle: string
  accent: Accent
  meta?: string
  open: boolean
  onToggle: () => void
  children: ReactNode
}

/**
 * Carte dépliable générique (années, conseils, …).
 * L'accessibilité (aria-expanded / aria-controls / aria-labelledby) est gérée ici.
 */
export default function AccordionCard({
  id,
  badge,
  title,
  subtitle,
  accent,
  meta,
  open,
  onToggle,
  children,
}: AccordionCardProps) {
  const styles = accentStyles[accent]
  const panelId = `panneau-${id}`
  const titleId = `titre-${id}`

  return (
    <section
      className={[
        'panel panel-hover overflow-hidden transition-colors duration-300',
        styles.ring,
        open ? styles.openBorder : '',
      ].join(' ')}
      aria-labelledby={titleId}
    >
      <div className={['h-1 w-full', styles.bar].join(' ')} aria-hidden="true" />

      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={panelId}
        className="flex w-full items-center gap-4 px-5 py-5 text-left sm:px-6"
      >
        <span
          className={[
            'inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border font-display text-lg font-bold',
            styles.badge,
          ].join(' ')}
        >
          {badge}
        </span>

        <span className="min-w-0 flex-1">
          <span id={titleId} className="block font-display text-base font-semibold text-mist-50 sm:text-lg">
            {title}
          </span>
          <span className="mt-0.5 block truncate text-sm text-mist-400">{subtitle}</span>
        </span>

        {meta && <span className="hidden text-xs font-medium text-mist-400 sm:block">{meta}</span>}

        <ChevronDown
          className={[
            'h-5 w-5 shrink-0 text-mist-400 transition-transform duration-300',
            open ? 'rotate-180' : '',
          ].join(' ')}
          aria-hidden="true"
        />
      </button>

      <div
        id={panelId}
        className={[
          'grid transition-[grid-template-rows] duration-300 ease-out',
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
        ].join(' ')}
      >
        <div className="overflow-hidden">
          <div className="border-t border-white/[0.06] px-5 py-5 sm:px-6">{children}</div>
        </div>
      </div>
    </section>
  )
}
