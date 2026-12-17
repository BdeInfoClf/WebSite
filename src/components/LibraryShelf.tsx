import { BookOpen, File, FileText, Link2, Video, X } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { Resource, ResourceKind, Subject, Year } from '../data/courses'
import { accentStyles } from '../lib/accents'

const kindIcons: Record<ResourceKind, LucideIcon> = {
  pdf: FileText,
  link: Link2,
  video: Video,
  other: File,
}

const spineStyles: Record<Year['accent'], string> = {
  cyan: 'from-cyan-accent to-cyan-deep',
  coral: 'from-coral to-[#dd6a3d]',
  rose: 'from-rose-soft to-[#e08c8c]',
}

interface LibraryShelfProps {
  year: Year
  subjects: Subject[]
  selectedId: string | null
  onSelect: (id: string | null) => void
  /** Ouvre un PDF dans le lecteur intégré (les autres types s'ouvrent dans un nouvel onglet). */
  onOpenResource: (resource: Resource) => void
}

/**
 * Un rayon de la bibliothèque : une année et ses matières présentées comme
 * des livres. Un clic sur un livre ouvre la fiche (description + ressources).
 */
export default function LibraryShelf({
  year,
  subjects,
  selectedId,
  onSelect,
  onOpenResource,
}: LibraryShelfProps) {
  const styles = accentStyles[year.accent]
  const selected = subjects.find((subject) => subject.id === selectedId) ?? null

  return (
    <section aria-labelledby={`rayon-${year.id}`} className="min-w-0 animate-fade-up">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2
            id={`rayon-${year.id}`}
            className="flex items-center gap-3 font-display text-xl font-semibold text-mist-50"
          >
            <span
              className={[
                'inline-flex h-9 min-w-11 items-center justify-center rounded-lg border px-2 font-display text-sm font-bold',
                styles.badge,
              ].join(' ')}
            >
              {year.id}
            </span>
            {year.label}
          </h2>
          <p className="mt-1.5 text-sm text-mist-400">{year.tagline}</p>
        </div>
        <p className="text-xs font-medium uppercase tracking-[0.14em] text-mist-500">
          {subjects.length === 0
            ? 'Rayon vide'
            : `${subjects.length} matière${subjects.length > 1 ? 's' : ''}`}
        </p>
      </div>

      <div className="mt-5">
        {/* Fond du rayon */}
        <div
          className="relative flex items-end gap-3 overflow-x-auto rounded-t-2xl border border-b-0 border-white/[0.06] bg-gradient-to-b from-ink-850/60 to-ink-900/20 px-4 pt-12 sm:gap-4 sm:px-6"
          style={{ scrollbarWidth: 'thin' }}
        >
          <div
            className={[
              'pointer-events-none absolute inset-x-0 top-0 h-24 opacity-[0.12]',
              'bg-gradient-to-b',
              year.accent === 'cyan'
                ? 'from-cyan-accent'
                : year.accent === 'coral'
                  ? 'from-coral'
                  : 'from-rose-soft',
            ].join(' ')}
            aria-hidden="true"
          />

          {subjects.length === 0 ? (
            <div className="flex h-44 w-full flex-col items-center justify-center rounded-xl border border-dashed border-white/10 bg-white/[0.015] px-4 py-8 text-center sm:h-52">
              <BookOpen className="h-5 w-5 text-mist-500" aria-hidden="true" />
              <p className="mt-2 text-sm font-medium text-mist-300">
                Les matières seront bientôt disponibles
              </p>
              <p className="mt-1 text-xs text-mist-500">
                Les fiches données pour {year.id} seront rangées ici.
              </p>
            </div>
          ) : (
            subjects.map((subject) => {
              const isSelected = selectedId === subject.id
              return (
                <button
                  key={subject.id}
                  type="button"
                  onClick={() => onSelect(isSelected ? null : subject.id)}
                  aria-expanded={isSelected}
                  className={[
                    'relative flex h-44 w-14 shrink-0 items-center justify-center rounded-t-md bg-gradient-to-b pb-0 shadow-[inset_-6px_0_10px_-6px_rgb(0_0_0_/_0.35),inset_6px_0_10px_-8px_rgb(255_255_255_/_0.25)] transition-[transform,box-shadow] duration-300 ease-out sm:h-52 sm:w-16',
                    spineStyles[year.accent],
                    isSelected
                      ? '-translate-y-3 ring-2 ring-mist-50/70'
                      : 'hover:-translate-y-2 focus-visible:-translate-y-2',
                  ].join(' ')}
                >
                  <span
                    className="pointer-events-none absolute inset-x-0 top-0 h-4 border-b border-black/15 bg-black/10"
                    aria-hidden="true"
                  />
                  <span
                    className="pointer-events-none absolute inset-x-1 bottom-4 top-6 rounded-md border border-black/10"
                    aria-hidden="true"
                  />
                  <span className="relative max-h-[78%] rotate-180 overflow-hidden whitespace-nowrap font-display text-[13px] font-bold uppercase tracking-[0.08em] text-ink-950 [writing-mode:vertical-rl] sm:text-sm">
                    {subject.name}
                  </span>
                </button>
              )
            })
          )}
        </div>

        {/* Planche du rayon */}
        <div
          className="h-3 rounded-b-xl border border-t-white/10 border-white/[0.06] bg-gradient-to-b from-ink-600 to-ink-800 shadow-[0_14px_24px_-14px_rgb(0_0_0_/_0.9)]"
          aria-hidden="true"
        />
      </div>

      {selected && (
        <div className="mt-4 min-w-0 animate-fade-up rounded-2xl border border-white/[0.07] bg-ink-900/70 p-5 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p
                className={[
                  'text-[11px] font-semibold uppercase tracking-[0.16em]',
                  styles.icon,
                ].join(' ')}
              >
                {year.id} · Matière
              </p>
              <h3 className="mt-1 font-display text-lg font-semibold text-mist-50">
                {selected.name}
              </h3>
              {selected.description && (
                <p className="mt-1.5 text-sm leading-relaxed text-mist-400">
                  {selected.description}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => onSelect(null)}
              aria-label="Fermer la fiche"
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 text-mist-400 transition-colors hover:border-white/20 hover:text-mist-50"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {selected.resources.length === 0 ? (
            <p className="mt-4 rounded-xl border border-dashed border-white/10 px-4 py-3 text-sm text-mist-400">
              Aucune ressource pour cette matière pour le moment.
            </p>
          ) : (
            <ul className="mt-4 grid min-w-0 grid-cols-1 gap-2 sm:grid-cols-2">
              {selected.resources.map((resource) => {
                const Icon = kindIcons[resource.kind]
                const inner = (
                  <>
                    <Icon className="h-4 w-4 shrink-0 text-cyan-accent" aria-hidden="true" />
                    <span className="min-w-0 flex-1 text-left">
                      <span className="block truncate text-sm font-medium text-mist-50">
                        {resource.title}
                      </span>
                      {resource.description && (
                        <span className="block truncate text-xs text-mist-400">
                          {resource.description}
                        </span>
                      )}
                    </span>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-mist-500">
                      {resource.kind === 'pdf' ? 'Lire' : resource.kind}
                    </span>
                  </>
                )
                const boxClass =
                  'flex w-full items-center gap-3 rounded-xl border border-white/[0.07] bg-ink-950/40 px-4 py-3 transition-colors hover:border-cyan-accent/30 hover:bg-ink-850/70'

                return (
                  <li key={resource.id} className="min-w-0">
                    {resource.kind === 'pdf' ? (
                      <button
                        type="button"
                        onClick={() => onOpenResource(resource)}
                        className={boxClass}
                      >
                        {inner}
                      </button>
                    ) : (
                      <a href={resource.url} target="_blank" rel="noreferrer" className={boxClass}>
                        {inner}
                      </a>
                    )}
                  </li>
                )
              })}
            </ul>
          )}
        </div>
      )}
    </section>
  )
}
