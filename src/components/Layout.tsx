import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { DesignSwitcher } from './DesignSwitcher'
import { SmoothScroll, scrollToTop } from '../motion/SmoothScroll'
import { Close, Mark, Menu, Phone } from './Icons'

export const nav = [
  { to: '/journey', label: 'Recovery journey' },
  { to: '/programmes', label: 'Programmes' },
  { to: '/team', label: 'Team' },
  { to: '/facilities', label: 'Facilities' },
  { to: '/exercises', label: 'Exercises' },
]

export function Layout() {
  const { pathname } = useLocation()
  const [menu, setMenu] = useState(false)
  useEffect(() => { scrollToTop(); setMenu(false) }, [pathname])

  return (
    <div className="flex min-h-dvh flex-col">
      <SmoothScroll />
      <a href="#main" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus() }}
        className="sr-only focus:not-sr-only focus:fixed focus:start-3 focus:top-3 focus:z-[60] focus:rounded-full focus:bg-surface focus:px-4 focus:py-2.5 focus:font-semibold focus:shadow-pop">Skip to content</a>

      <header className="sticky top-0 z-40 bg-ground/85 shadow-[0_1px_0_var(--line)] backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link to="/" className="press flex min-h-11 items-center gap-2.5 rounded-full pe-2">
            <Mark className="size-9" />
            <span className="grid leading-none"><span className="font-display text-xl">Mendwell</span><span className="whitespace-nowrap text-[0.6875rem] font-medium text-ink-muted max-[379px]:hidden">Rehabilitation Centre · demo</span></span>
          </Link>
          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex items-center gap-0.5">
              {nav.map((n) => (
                <li key={n.to}><NavLink to={n.to} className={({ isActive }) => `inline-flex min-h-11 items-center rounded-full px-3.5 whitespace-nowrap text-[0.9375rem] font-medium transition-colors duration-150 hover-fine:bg-wash ${isActive ? 'bg-wash text-ink' : 'text-ink-muted'}`}>{n.label}</NavLink></li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <Link to="/assessment" className="press hidden min-h-11 items-center rounded-full bg-[var(--button-bg)] px-4 whitespace-nowrap text-[0.9375rem] font-semibold text-[var(--button-fg)] hover-fine:bg-[var(--button-bg-hover)] sm:inline-flex">Request an assessment</Link>
            <DesignSwitcher />
            <button type="button" className="press inline-flex size-11 items-center justify-center rounded-full shadow-[0_0_0_1px_var(--line-strong)] xl:hidden" aria-expanded={menu} aria-controls="mobile-nav" onClick={() => setMenu((m) => !m)}>
              {menu ? <Close className="size-5" /> : <Menu className="size-5" />}<span className="sr-only">{menu ? 'Close menu' : 'Open menu'}</span>
            </button>
          </div>
        </div>
        {menu && (
          <nav id="mobile-nav" aria-label="Main" className="border-t border-line px-4 pb-4 xl:hidden">
            <ul className="grid gap-1 pt-2">
              {[...nav, { to: '/assessment', label: 'Request an assessment' }].map((n) => (
                <li key={n.to}><NavLink to={n.to} className={({ isActive }) => `flex min-h-12 items-center rounded-[14px] px-3 text-base font-medium ${isActive ? 'bg-wash' : ''}`}>{n.label}</NavLink></li>
              ))}
            </ul>
          </nav>
        )}
      </header>

      <main id="main" tabIndex={-1} className="flex-1 outline-none"><Outlet /></main>

      <footer className="mt-24 bg-surface shadow-[0_-1px_0_var(--line)]">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 text-sm text-ink-muted sm:px-6 md:grid-cols-[1.3fr_1fr]">
          <div className="space-y-2">
            <p className="font-display text-base text-ink">Mendwell is a fictional centre made for a design demo.</p>
            <p className="max-w-[62ch]">Nothing here is medical advice or a plan for you. Therapists are invented, and charts use demo data. Explanations are written in our own words from NHS and MedlinePlus pages, linked where they appear.</p>
            <p className="flex flex-wrap gap-x-4 gap-y-1 pt-1"><Link className="underline" to="/about">About this demo</Link><Link className="underline" to="/privacy">Privacy</Link></p>
          </div>
          <p className="flex items-start gap-3 self-start rounded-card bg-wash p-4 text-ink">
            <Phone className="mt-0.5 size-5 shrink-0" />
            <span>If you are badly hurt or think it is an emergency, call your local emergency number now.</span>
          </p>
        </div>
      </footer>
    </div>
  )
}
