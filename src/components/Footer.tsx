import { Link } from 'react-router-dom'
import { ArrowUp } from 'lucide-react'
import logo from '../assets/logo.png'

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.06] bg-ink-950/60">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex items-center gap-3">
          <img src={logo} alt="" aria-hidden="true" className="h-9 w-auto object-contain opacity-90" />
          <p className="text-sm text-mist-400">
            Ressources pédagogiques <span className="text-mist-200">étudiantes</span>
          </p>
        </div>
        <div className="flex items-center gap-5 text-sm">
          <Link to="/" className="text-mist-400 transition-colors hover:text-mist-50">
            Accueil
          </Link>
          <Link to="/cours" className="text-mist-400 transition-colors hover:text-mist-50">
            Cours
          </Link>
          <Link to="/conseils" className="text-mist-400 transition-colors hover:text-mist-50">
            Conseils
          </Link>
          <a
            href="#contenu"
            aria-label="Remonter en haut de page"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-mist-300 transition-colors hover:border-cyan-accent/40 hover:text-cyan-accent"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
