import { Link } from 'react-router-dom'
import { ArrowRight, Bookmark, BookOpen, ChevronDown, HeartHandshake, Layers } from 'lucide-react'
import logo from '../assets/logo.png'

const steps = [
  {
    number: '01',
    icon: BookOpen,
    title: 'Choisis ton année',
    text: "1A, 2A ou 3A : chaque année a son rayon dans la bibliothèque.",
  },
  {
    number: '02',
    icon: Layers,
    title: 'Ouvre la matière',
    text: 'Les matières sont rangées par année. Un clic sur un livre ouvre la fiche et ses ressources.',
  },
  {
    number: '03',
    icon: Bookmark,
    title: 'Consulte les fiches',
    text: 'Des documents pris en cours par les étudiants des années passées, sur ordinateur comme sur mobile.',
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

        <div className="relative mx-auto grid w-full max-w-6xl items-center gap-14 px-5 pb-20 pt-14 sm:px-8 sm:pb-28 sm:pt-20 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="animate-fade-up">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-accent">
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              Bibliothèque de cours
            </p>

            <h1 className="mt-5 font-display text-4xl font-bold leading-[1.08] tracking-tight text-mist-50 sm:text-5xl lg:text-6xl">
              Tes cours, rangés{' '}
              <span className="bg-gradient-to-r from-cyan-accent via-cyan-deep to-coral bg-clip-text text-transparent">
                comme dans une bibliothèque.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-mist-300 sm:text-lg">
              Des fiches et des documents pris en cours par les étudiants des années passées,
              classés par année et par matière, pour t&apos;aider dans tes études.
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Link
                to="/cours"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-accent px-6 py-3.5 text-sm font-semibold text-ink-950 shadow-[0_0_0_1px_rgb(94_224_216_/_0.4)] transition-all duration-200 hover:bg-mist-50 hover:shadow-[0_8px_30px_-8px_rgb(94_224_216_/_0.5)]"
              >
                Ouvrir la bibliothèque
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
              <a
                href="#principe"
                className="inline-flex items-center justify-center rounded-xl border border-white/10 px-6 py-3.5 text-sm font-medium text-mist-200 transition-colors duration-200 hover:border-white/20 hover:bg-white/[0.04] hover:text-mist-50"
              >
                Voir comment ça marche
              </a>
            </div>
          </div>

          <div className="relative animate-fade-in [animation-delay:120ms]">
            <div className="relative mx-auto w-full max-w-[19rem]">
              {/* Onglets du carnet */}
              <div
                className="absolute -right-2.5 top-10 z-10 flex flex-col gap-1.5 sm:-right-3"
                aria-hidden="true"
              >
                <span className="rounded-r-md bg-cyan-accent px-2 py-1 font-display text-[11px] font-bold text-ink-950 shadow-[0_4px_12px_-4px_rgb(0_0_0_/_0.6)]">
                  1A
                </span>
                <span className="rounded-r-md bg-coral px-2 py-1 font-display text-[11px] font-bold text-ink-950 shadow-[0_4px_12px_-4px_rgb(0_0_0_/_0.6)]">
                  2A
                </span>
                <span className="rounded-r-md bg-rose-soft px-2 py-1 font-display text-[11px] font-bold text-ink-950 shadow-[0_4px_12px_-4px_rgb(0_0_0_/_0.6)]">
                  3A
                </span>
              </div>

              {/* Couverture du carnet */}
              <div className="relative overflow-hidden rounded-[1.5rem] border border-white/[0.08] bg-gradient-to-br from-ink-800 via-ink-850 to-ink-950 pb-12 pl-12 pr-6 pt-12 shadow-[0_30px_70px_-30px_rgb(0_0_0_/_0.9)]">
                <div
                  className="absolute inset-y-0 left-0 w-6 border-r border-white/[0.08] bg-gradient-to-b from-ink-700 via-ink-800 to-ink-900"
                  aria-hidden="true"
                >
                  <div className="mx-auto mt-8 h-[72%] w-0 border-l border-dashed border-white/20" />
                </div>
                <div
                  className="pointer-events-none absolute inset-y-0 left-6 right-0"
                  style={{
                    backgroundImage:
                      'repeating-linear-gradient(to bottom, transparent 0 31px, rgb(255 255 255 / 0.045) 31px 32px)',
                  }}
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute inset-y-0 left-12 w-px bg-coral/20"
                  aria-hidden="true"
                />

                <img
                  src={logo}
                  alt="Logo de l'association étudiante"
                  className="relative mx-auto w-full max-w-[12rem] object-contain drop-shadow-[0_12px_40px_rgb(64_208_176_/_0.18)] animate-drift"
                />
              </div>

              {/* Marque-page */}
              <div
                className="absolute -top-3 right-12 h-16 w-6 bg-coral shadow-[0_8px_18px_-8px_rgb(0_0_0_/_0.8)]"
                style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 80%, 0 100%)' }}
                aria-hidden="true"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="principe" className="border-t border-white/[0.06] py-16 sm:py-24">
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-mist-50 sm:text-3xl">
              Comment ça marche
            </h2>
            <p className="mt-4 text-mist-300">
              Trois étapes, comme dans une bibliothèque : le rayon, la matière, puis la fiche.
            </p>
          </div>

          <ol className="mt-10 grid gap-4 sm:grid-cols-3">
            {steps.map(({ number, icon: Icon, title, text }) => (
              <li key={number} className="panel panel-hover relative overflow-hidden p-6">
                <span
                  className="pointer-events-none absolute right-5 top-4 font-display text-4xl font-bold text-white/[0.05]"
                  aria-hidden="true"
                >
                  {number}
                </span>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-accent/20 bg-cyan-accent/[0.08] text-cyan-accent">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-display text-lg font-semibold text-mist-50">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-mist-400">{text}</p>
              </li>
            ))}
          </ol>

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

      <section id="faq" className="border-t border-white/[0.06] py-16 sm:py-24">
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-mist-50 sm:text-3xl">
              Questions fréquentes
            </h2>
            <p className="mt-4 text-mist-300">
              Dons, corrections : les réponses aux questions les plus fréquentes.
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
                  La bibliothèque est ouverte
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-mist-400 sm:text-base">
                  Les trois années sont en place. Les matières et leurs fiches seront ajoutées au
                  fil des dons.
                </p>
              </div>
              <Link
                to="/cours"
                className="group inline-flex shrink-0 items-center gap-2 rounded-xl border border-cyan-accent/30 bg-cyan-accent/10 px-5 py-3 text-sm font-semibold text-cyan-accent transition-colors duration-200 hover:bg-cyan-accent hover:text-ink-950"
              >
                Ouvrir la bibliothèque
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
