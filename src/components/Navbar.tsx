import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { GraduationCap, Menu, X } from 'lucide-react'
import logo from '../assets/logo.png'

const links = [
  { to: '/', label: 'Accueil' },
  { to: '/cours', label: 'Cours' },
  { to: '/conseils', label: 'Conseils' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-ink-950/80 backdrop-blur-xl">
      <nav
        aria-label="Navigation principale"
        className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:px-8"
      >
        <Link to="/" className="group flex items-center gap-3" aria-label="Retour à l'accueil">
          <img
            src={logo}
            alt="Logo du site"
            className="h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
          />
          <span className="hidden text-sm font-semibold tracking-wide text-mist-50 sm:block">
            Ressources <span className="text-cyan-accent">étudiantes</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                [
                  'relative rounded-lg px-4 py-2 text-sm font-medium transition-colors duration-200',
                  isActive
                    ? 'text-mist-50 after:absolute after:inset-x-4 after:-bottom-[1px] after:h-px after:bg-cyan-accent'
                    : 'text-mist-400 hover:bg-white/[0.04] hover:text-mist-50',
                ].join(' ')
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/cours"
            className="hidden items-center gap-2 rounded-lg border border-cyan-accent/30 bg-cyan-accent/10 px-4 py-2 text-sm font-semibold text-cyan-accent transition-colors duration-200 hover:bg-cyan-accent/20 hover:text-mist-50 sm:inline-flex"
          >
            <GraduationCap className="h-4 w-4" aria-hidden="true" />
            Accéder aux cours
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-mist-200 transition-colors hover:bg-white/[0.05] md:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          >
            {open ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="menu-mobile" className="border-t border-white/[0.06] bg-ink-950/95 px-5 pb-5 pt-3 md:hidden">
          <div className="flex flex-col gap-1">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  [
                    'rounded-lg px-4 py-3 text-base font-medium transition-colors',
                    isActive
                      ? 'bg-cyan-accent/10 text-cyan-accent'
                      : 'text-mist-300 hover:bg-white/[0.04] hover:text-mist-50',
                  ].join(' ')
                }
              >
                {link.label}
              </NavLink>
            ))}
            <Link
              to="/cours"
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-lg bg-cyan-accent px-4 py-3 text-sm font-semibold text-ink-950"
            >
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              Accéder aux cours
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
