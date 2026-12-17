import { lazy, Suspense, useMemo, useState } from 'react'
import { Library, Search, X } from 'lucide-react'
import { years, type Resource, type YearId } from '../data/courses'
import LibraryShelf from '../components/LibraryShelf'

// pdf.js (~500 kB) n'est chargé que lorsqu'un PDF est ouvert.
const PdfReader = lazy(() => import('../components/PdfReader'))

type YearFilter = 'all' | YearId

/** Un sujet est retenu si son nom, sa description, une ressource ou un titre de ressource correspond. */
function matchesQuery(
  name: string,
  description: string | undefined,
  resources: Resource[],
  needle: string,
): boolean {
  if (!needle) return true
  if (name.toLowerCase().includes(needle)) return true
  if ((description ?? '').toLowerCase().includes(needle)) return true
  return resources.some(
    (resource) =>
      resource.title.toLowerCase().includes(needle) ||
      (resource.description ?? '').toLowerCase().includes(needle),
  )
}

export default function Courses() {
  const [filter, setFilter] = useState<YearFilter>('all')
  const [query, setQuery] = useState('')
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [openPdf, setOpenPdf] = useState<Resource | null>(null)

  const needle = query.trim().toLowerCase()

  const shelves = useMemo(
    () =>
      years
        .filter((year) => filter === 'all' || year.id === filter)
        .map((year) => ({
          year,
          subjects: year.subjects.filter((subject) =>
            matchesQuery(subject.name, subject.description, subject.resources, needle),
          ),
        }))
        .filter((shelf) => !needle || shelf.subjects.length > 0),
    [filter, needle],
  )

  const filters: { id: YearFilter; label: string }[] = [
    { id: 'all', label: 'Toutes' },
    ...years.map((year) => ({ id: year.id as YearFilter, label: year.id })),
  ]

  return (
    <div className="page-enter">
      <section className="border-b border-white/[0.06]">
        <div className="mx-auto w-full max-w-6xl px-5 pb-10 pt-14 sm:px-8 sm:pb-12 sm:pt-20">
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-accent">
            <Library className="h-4 w-4" aria-hidden="true" />
            Bibliothèque
          </p>
          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-mist-50 sm:text-4xl">
            Ressources pédagogiques
          </h1>
          <p className="mt-4 max-w-2xl leading-relaxed text-mist-300">
            Les cours et les fiches donnés par les étudiants des années passées, rangés par année
            puis par matière. Les dons sont issus de notes prises en cours et ne doivent pas être
            générés par IA à partir de supports de cours qui ne le permettent pas.
          </p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <label htmlFor="recherche-matieres" className="sr-only">
              Rechercher une matière ou une fiche
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-mist-500"
              aria-hidden="true"
            />
            <input
              id="recherche-matieres"
              type="search"
              value={query}
              onChange={(event) => {
                setQuery(event.target.value)
                setSelectedId(null)
              }}
              placeholder="Rechercher une matière ou une fiche…"
              className="w-full rounded-xl border border-white/10 bg-ink-900/70 py-2.5 pl-10 pr-10 text-sm text-mist-50 placeholder:text-mist-500 transition-colors hover:border-white/20 focus:border-cyan-accent/50 [&::-webkit-search-cancel-button]:appearance-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery('')
                  setSelectedId(null)
                }}
                aria-label="Effacer la recherche"
                className="absolute right-2.5 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-lg text-mist-400 transition-colors hover:bg-white/[0.06] hover:text-mist-50"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filtrer par année">
            {filters.map((item) => {
              const active = filter === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setFilter(item.id)
                    setSelectedId(null)
                  }}
                  aria-pressed={active}
                  className={[
                    'rounded-lg px-4 py-2.5 text-sm font-medium transition-colors duration-200',
                    active
                      ? 'bg-cyan-accent text-ink-950'
                      : 'border border-white/10 text-mist-300 hover:border-white/20 hover:bg-white/[0.04] hover:text-mist-50',
                  ].join(' ')}
                >
                  {item.label}
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-10 grid min-w-0 grid-cols-1 gap-10">
          {shelves.length === 0 ? (
            <div className="panel flex flex-col items-center px-6 py-12 text-center">
              <Search className="h-5 w-5 text-mist-500" aria-hidden="true" />
              <p className="mt-3 text-sm font-medium text-mist-200">
                Aucune matière ne correspond à ta recherche
              </p>
              <p className="mt-1 text-sm text-mist-400">
                Essaie un autre mot-clé, ou explore les rayons par année.
              </p>
            </div>
          ) : (
            shelves.map(({ year, subjects }) => (
              <LibraryShelf
                key={year.id}
                year={year}
                subjects={subjects}
                selectedId={selectedId}
                onSelect={setSelectedId}
                onOpenResource={setOpenPdf}
              />
            ))
          )}
        </div>

        <p className="mt-10 text-center text-sm text-mist-500">
          Les matières seront ajoutées au fil des dons. Pour proposer une fiche, contacte le BDE.
        </p>
      </section>

      {openPdf && (
        <Suspense fallback={null}>
          <PdfReader resource={openPdf} onClose={() => setOpenPdf(null)} />
        </Suspense>
      )}
    </div>
  )
}
