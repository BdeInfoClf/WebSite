import { Link } from 'react-router-dom'
import { ArrowRight, BookOpen, ChevronDown, FolderOpen, HeartHandshake, Layers } from 'lucide-react'
import logo from '../assets/logo.png'
import { years } from '../data/courses'

const features = [
  {
    icon: FolderOpen,
    title: 'Organisé par année',
    description:
      'Retrouve tes ressources classées par année puis par matière, sans chercher dans des dossiers éparpillés.',
  },
  {
    icon: Layers,
    title: 'Une interface unique',
    description:
      'Un espace clair et lisible, pensé pour consulter un cours rapidement sur ordinateur comme sur mobile.',
  },
  {
    icon: BookOpen,
    title: 'Des ressources à portée de main',
    description:
      'Cours, documents et supports pédagogiques réunis au même endroit, prêts à être ajoutés au fil du semestre.',
  },
]

const faqItems = [
  {
    question: 'Comment faire un don ?',
    answer:
      'Pour faire un don, contacte le BDE pour savoir où transmettre tes fiches.',
  },
  {
    question: 'Quelles ressources peuvent être données ?',
    answer:
      'Les ressources données doivent provenir de notes prises en cours. Elles ne doivent pas être générées par IA à partir de supports de cours qui ne le permettent pas.',
  },
  {
    question: 'Puis-je améliorer des cours existants ou signaler des erreurs ?',
    answer:
      'Oui. Si tu souhaites améliorer une fiche existante, télécharge-la, apporte tes modifications et transmets-la au BDE.',
  },
]

export default function Home() {
  return (
    <div className="page-enter">
      <section className="relative overflow-hidden">
        <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -right-32 top-10 h-[28rem] w-[28rem] rounded-full bg-cyan-deep/10 blur-3xl animate-drift"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -left-40 top-40 h-[24rem] w-[24rem] rounded-full bg-blue-deep/25 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-5 pb-20 pt-16 sm:px-8 sm:pb-28 sm:pt-24 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="animate-fade-up">
            <p className="inline-flex items-center gap-2 rounded-full border border-cyan-accent/25 bg-cyan-accent/[0.07] px-3.5 py-1.5 text-xs font-medium uppercase tracking-[0.16em] text-cyan-accent">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-accent" aria-hidden="true" />
              Plateforme étudiante
            </p>

            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.08] tracking-tight text-mist-50 sm:text-5xl lg:text-6xl">
              Tes ressources pédagogiques,{' '}
              <span className="bg-gradient-to-r from-cyan-accent via-cyan-deep to-coral bg-clip-text text-transparent">
                réunies au même endroit.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-mist-300 sm:text-lg">
              Un espace simple pour organiser et consulter les cours par année et par matière.
              Conçu pour être clair, rapide et agréable, sur tous tes écrans.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                to="/cours"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-accent px-6 py-3.5 text-sm font-semibold text-ink-950 shadow-[0_0_0_1px_rgb(94_224_216_/_0.4)] transition-all duration-200 hover:bg-mist-50 hover:shadow-[0_8px_30px_-8px_rgb(94_224_216_/_0.5)]"
              >
                Accéder aux cours
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
              <a
                href="#plateforme"
                className="inline-flex items-center justify-center rounded-xl border border-white/10 px-6 py-3.5 text-sm font-medium text-mist-200 transition-colors duration-200 hover:border-white/20 hover:bg-white/[0.04] hover:text-mist-50"
              >
                Découvrir la plateforme
              </a>
            </div>

            <dl className="mt-12 grid max-w-md grid-cols-3 gap-4 border-t border-white/[0.06] pt-6">
              {years.map((year) => (
                <div key={year.id}>
                  <dt className="font-display text-2xl font-semibold text-mist-50">{year.id}</dt>
                  <dd className="mt-1 text-xs text-mist-400">Année</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative animate-fade-in [animation-delay:120ms]">
            <div className="relative mx-auto flex max-w-sm flex-col items-center overflow-hidden rounded-3xl border border-white/[0.08] bg-ink-900/70 p-10 backdrop-blur">
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-cyan-deep/10 to-transparent"
                aria-hidden="true"
              />
              <div
                className="absolute inset-0 opacity-[0.35]"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgb(255 255 255 / 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgb(255 255 255 / 0.05) 1px, transparent 1px)',
                  backgroundSize: '32px 32px',
                }}
                aria-hidden="true"
              />
              <img
                src={logo}
                alt="Logo de la plateforme de ressources étudiantes"
                className="relative w-full max-w-[15rem] object-contain drop-shadow-[0_12px_40px_rgb(64_208_176_/_0.18)] animate-drift"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="plateforme" className="border-t border-white/[0.06] py-16 sm:py-24">
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-mist-50 sm:text-3xl">
              Une plateforme pensée pour tes études
            </h2>
            <p className="mt-4 text-mist-300">
              L&apos;essentiel est d&apos;accéder rapidement à ce dont tu as besoin. Voici comment
              l&apos;espace est organisé.
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(({ icon: Icon, title, description }) => (
              <article key={title} className="panel panel-hover p-6">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-accent/20 bg-cyan-accent/[0.08] text-cyan-accent">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-mist-50">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist-400">{description}</p>
              </article>
            ))}
          </div>

          <div className="panel mt-6 flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:gap-6">
            <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-coral/20 bg-coral/[0.08] text-coral">
              <HeartHandshake className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h3 className="font-display text-lg font-semibold text-mist-50">
                Un partage entre étudiants
              </h3>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-mist-400">
                Les ressources proviennent de dons des étudiants des années passées. Le but est
                d&apos;aider les nouveaux étudiants dans leurs études. Les dons doivent provenir de
                notes prises en cours et ne pas être générés par IA à partir de supports de cours
                qui ne le permettent pas. Le site est entretenu par les membres de l&apos;association
                étudiante.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-white/[0.06] py-16 sm:py-24">
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-mist-50 sm:text-3xl">
              Questions fréquentes
            </h2>
            <p className="mt-4 text-mist-300">
              Deux questions reviennent souvent : comment contribuer et comment améliorer une fiche.
            </p>
          </div>

          <div className="mt-10 grid gap-4">
            {faqItems.map(({ question, answer }) => (
              <details
                key={question}
                className="group panel px-5 py-4 transition-colors duration-200 hover:border-white/15 sm:px-6"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium text-mist-50 sm:text-base [&::-webkit-details-marker]:hidden">
                  <span>{question}</span>
                  <ChevronDown
                    className="h-5 w-5 shrink-0 text-mist-400 transition-transform duration-200 group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-3 border-t border-white/[0.06] pt-3 text-sm leading-relaxed text-mist-300">
                  {answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20 sm:pb-28">
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <div className="panel relative overflow-hidden px-6 py-10 sm:px-10 sm:py-12">
            <div
              className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-cyan-deep/10 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-xl">
                <h2 className="font-display text-xl font-semibold text-mist-50 sm:text-2xl">
                  Prêt à explorer tes cours ?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-mist-400 sm:text-base">
                  Les trois années sont déjà en place. Les matières et leurs ressources seront
                  ajoutées progressivement.
                </p>
              </div>
              <Link
                to="/cours"
                className="group inline-flex shrink-0 items-center gap-2 rounded-xl border border-cyan-accent/30 bg-cyan-accent/10 px-5 py-3 text-sm font-semibold text-cyan-accent transition-colors duration-200 hover:bg-cyan-accent hover:text-ink-950"
              >
                Voir les cours
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
