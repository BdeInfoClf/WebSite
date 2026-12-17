import { useState } from 'react'
import { BookOpen } from 'lucide-react'
import { years, type YearId } from '../data/courses'
import YearAccordion from '../components/YearAccordion'

export default function Courses() {
  const [openYear, setOpenYear] = useState<YearId | null>('1A')

  const toggle = (id: YearId) => {
    setOpenYear((current) => (current === id ? null : id))
  }

  return (
    <div className="page-enter">
      <section className="border-b border-white/[0.06]">
        <div className="mx-auto w-full max-w-6xl px-5 pb-12 pt-14 sm:px-8 sm:pb-16 sm:pt-20">
          <p className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-cyan-accent">
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            Espace cours
          </p>
          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-mist-50 sm:text-4xl">
            Ressources pédagogiques
          </h1>
          <p className="mt-4 max-w-2xl leading-relaxed text-mist-300">
            Sélectionne une année pour consulter ses matières et les ressources associées.
            L&apos;organisation suit la hiérarchie année, puis matière. Les ressources proviennent
            de dons des étudiants des années passées, pour aider les nouveaux étudiants dans leurs
            études. Les dons sont issus de notes prises en cours et ne doivent pas être générés par
            IA à partir de supports de cours qui ne le permettent pas.
          </p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
        <div className="grid gap-5">
          {years.map((year) => (
            <YearAccordion
              key={year.id}
              year={year}
              open={openYear === year.id}
              onToggle={() => toggle(year.id)}
            />
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-mist-500">
          Les matières et ressources seront ajoutées au cours de l&apos;année.
        </p>
      </section>
    </div>
  )
}
