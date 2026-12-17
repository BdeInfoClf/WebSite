import { ChevronDown, FolderOpen } from 'lucide-react'
import type { Year } from '../data/courses'
import { accentStyles } from '../lib/accents'
import AccordionCard from './AccordionCard'
import EmptyState from './EmptyState'

interface YearAccordionProps {
  year: Year
  open: boolean
  onToggle: () => void
}

export default function YearAccordion({ year, open, onToggle }: YearAccordionProps) {
  const styles = accentStyles[year.accent]
  const subjectCount = year.subjects.length

  return (
    <AccordionCard
      id={`annee-${year.id}`}
      badge={year.id}
      title={year.label}
      subtitle={year.tagline}
      accent={year.accent}
      meta={subjectCount === 0 ? 'Bientôt disponible' : `${subjectCount} matière${subjectCount > 1 ? 's' : ''}`}
      open={open}
      onToggle={onToggle}
    >
      {subjectCount === 0 ? (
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
                    className={[
                      'h-4 w-4 shrink-0 text-mist-400 transition-transform duration-200 group-open:rotate-180',
                      styles.icon,
                    ].join(' ')}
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
    </AccordionCard>
  )
}
