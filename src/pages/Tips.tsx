import { useState } from 'react'
import { Lightbulb, Sparkles } from 'lucide-react'
import type { YearId } from '../data/courses'
import { tipsByYear } from '../data/tips'
import AccordionCard from '../components/AccordionCard'
import EmptyState from '../components/EmptyState'

export default function Tips() {
  const [openYear, setOpenYear] = useState<YearId | null>('1A')

  const toggle = (id: YearId) => {
    setOpenYear((current) => (current === id ? null : id))
  }

  return (
    <div className="page-enter">
      <section className="border-b border-white/[0.06]">
        <div className="mx-auto w-full max-w-6xl px-5 pb-12 pt-14 sm:px-8 sm:pb-16 sm:pt-20">
          <p className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.16em] text-coral">
            <Lightbulb className="h-4 w-4" aria-hidden="true" />
            Espace conseils
          </p>
          <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-mist-50 sm:text-4xl">
            Conseils par année
          </h1>
          <p className="mt-4 max-w-2xl leading-relaxed text-mist-300">
            Des conseils pratiques transmis par les étudiants des années passées, pour t&apos;aider
            à organiser ton travail et à réussir tes études.
          </p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
        <div className="grid gap-5">
          {tipsByYear.map((yearTips) => (
            <AccordionCard
              key={yearTips.id}
              id={`conseils-${yearTips.id}`}
              badge={yearTips.id}
              title={yearTips.label}
              subtitle={yearTips.tagline}
              accent={yearTips.accent}
              meta={yearTips.tips.length === 0 ? 'Bientôt disponible' : `${yearTips.tips.length} conseil${yearTips.tips.length > 1 ? 's' : ''}`}
              open={openYear === yearTips.id}
              onToggle={() => toggle(yearTips.id)}
            >
              {yearTips.tips.length === 0 ? (
                <EmptyState
                  icon={Sparkles}
                  title="Les conseils seront bientôt disponibles"
                  description={`Les conseils pour ${yearTips.id} seront ajoutés ici par les membres de l’association étudiante.`}
                />
              ) : (
                <ul className="space-y-3">
                  {yearTips.tips.map((tip) => (
                    <li key={tip.id} className="rounded-xl border border-white/[0.07] bg-ink-950/40 px-4 py-3.5">
                      <h2 className="text-sm font-medium text-mist-50">{tip.title}</h2>
                      <p className="mt-1.5 text-sm leading-relaxed text-mist-400">{tip.content}</p>
                    </li>
                  ))}
                </ul>
              )}
            </AccordionCard>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-mist-500">
          Page entretenue par les membres de l&apos;association étudiante.
        </p>
      </section>
    </div>
  )
}
