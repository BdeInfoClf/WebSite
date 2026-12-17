import { ChevronDown, FolderOpen } from 'lucide-react'
import type { Accent, Year } from '../data/courses'
import EmptyState from './EmptyState'

const accentStyles: Record<
  Accent,
  { badge: string; bar: string; ring: string; openBorder: string; icon: string }
> = {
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

interface YearAccordionProps {
  year: Year
  open: boolean
  onToggle: () => void
}

export default function YearAccordion({ year, open, onToggle }: YearAccordionProps) {
  const styles = accentStyles[year.accent]
  const panelId = `annee-${year.id}`

  return (
    <section
      className={[
        'panel panel-hover overflow-hidden transition-colors duration-300',
        styles.ring,
        open ? styles.openBorder : '',
      ].join(' ')}
      aria-labelledby={`titre-${year.id}`}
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
          {year.id}
        </span>

        <span className="min-w-0 flex-1">
          <span id={`titre-${year.id}`} className="block font-display text-base font-semibold text-mist-50 sm:text-lg">
            {year.label}
          </span>
          <span className="mt-0.5 block truncate text-sm text-mist-400">{year.tagline}</span>
        </span>

        <span className="hidden text-xs font-medium text-mist-400 sm:block">
          {year.subjects.length === 0 ? 'Bientôt disponible' : `${year.subjects.length} matière${year.subjects.length > 1 ? 's' : ''}`}
        </span>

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
          <div className="border-t border-white/[0.06] px-5 py-5 sm:px-6">
            {year.subjects.length === 0 ? (
              <EmptyState
                icon={FolderOpen}
                title="Les matières seront bientôt disponibles"
                description={`Les ressources de ${year.id} seront ajoutées ici, organisées par matière.`}
              />
            ) : (
              <ul className="grid gap-3 sm:grid-cols-2">
                {year.subjects.map((subject) => (
                  <li key={subject.id}>
                    <details className="group rounded-xl border border-white/[0.07] bg-ink-950/40 transition-colors hover:border-white/15">
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3.5 text-sm font-medium text-mist-50 [&::-webkit-details-marker]:hidden">
                        <span>{subject.name}</span>
                        <ChevronDown
                          className={[ 'h-4 w-4 shrink-0 text-mist-400 transition-transform duration-200 group-open:rotate-180', styles.icon ].join(' ')}
                          aria-hidden="true"
                        />
                      </summary>
                      <div className="border-t border-white/[0.06] px-4 py-3">
                        {subject.description && (
                          <p className="mb-3 text-sm text-mist-400">{subject.description}</p>
                        )}
                        {subject.resources.length === 0 ? (
                          <p className="text-sm text-mist-400">Aucune ressource pour le moment.</p>
                        ) : (
                          <ul className="space-y-2">
                            {subject.resources.map((resource) => (
                              <li key={resource.id}>
                                <a
                                  href={resource.url}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="flex items-center justify-between gap-3 rounded-lg px-2 py-2 text-sm text-mist-200 transition-colors hover:bg-white/[0.04] hover:text-cyan-accent"
                                >
                                  <span>{resource.title}</span>
                                  <span className="text-xs uppercase text-mist-500">{resource.kind}</span>
                                </a>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </details>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
