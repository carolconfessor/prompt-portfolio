import { NavLink, Outlet } from 'react-router-dom'
import { Cloud } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { ROUTES } from '@/constants/routes'
import { LanguageSwitcher } from '@/components/LanguageSwitcher'

export function AppLayout() {
  const { t } = useTranslation()

  const links = [
    { to: ROUTES.about, label: t('nav.about') },
    { to: ROUTES.blog, label: t('nav.blog') },
    { to: ROUTES.portfolio, label: t('nav.portfolio') },
    { to: ROUTES.community, label: t('nav.community') },
  ]

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="pointer-events-none fixed inset-x-0 top-0 h-40 bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.14),_transparent_25%)] opacity-80" />
      <div className="pointer-events-none fixed inset-x-0 bottom-0 h-72 bg-[radial-gradient(circle_at_bottom,_rgba(236,72,153,0.13),_transparent_25%)] opacity-75" />

      <header className="sticky top-0 z-20 border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3 text-slate-100">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-800/80 text-cyan-400 shadow-[0_0_40px_rgba(56,189,248,0.15)]">
              <Cloud className="h-5 w-5" />
            </span>
            <div>
              <p className="text-lg font-semibold tracking-tight text-white">{t('nav.brand')}</p>
              <p className="text-xs uppercase tracking-[0.35em] text-slate-500">{t('nav.tagline')}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <nav className="hidden items-center gap-4 md:flex">
              {links.map(({ to, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  className={({ isActive }) =>
                    `text-sm font-medium transition ${isActive ? 'text-cyan-300' : 'text-slate-300 hover:text-cyan-200'}`
                  }
                >
                  {label}
                </NavLink>
              ))}
            </nav>
            <LanguageSwitcher />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10">
        <Outlet />
      </main>
    </div>
  )
}
