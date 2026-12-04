import { Link } from 'react-router-dom'
import { chapters, journeyNote } from '../content/journey'
import { programmes } from '../content/programmes'
import { rooms } from '../content/rooms'
import { Figure } from '../figure/Figure'
import { poses } from '../figure/pose'
import { HomeHero } from '../motion/HomeHero'
import { Arrow } from '../components/Icons'
import { btn } from '../components/ui'
import { useTitle } from '../useTitle'

export function Home() {
  useTitle('Recovery, one movement at a time')
  return (
    <>
      <section className="mx-auto max-w-7xl px-3 pt-3 sm:px-6 sm:pt-6">
        <div className="grid overflow-hidden rounded-panel bg-field text-on-field shadow-[0_0_0_1px_var(--line)] md:grid-cols-[1.15fr_0.85fr]">
          <div className="flex flex-col justify-center gap-6 px-6 py-12 sm:px-12 sm:py-16 lg:py-24">
            <h1 className="max-w-[12ch] text-[clamp(2.75rem,7vw,5.75rem)] leading-[0.98]">Recovery, one movement at a time.</h1>
            <p className="max-w-[44ch] text-lg opacity-85">Rehabilitation for sports injuries, life after surgery, back and neck pain, and stroke. Built around what you want to get back to.</p>
            <div className="flex flex-wrap gap-3">
              <Link to="/journey" className={btn.fieldPrimary}>See a recovery journey <Arrow className="size-4" /></Link>
              <Link to="/assessment" className={btn.fieldSecondary}>Request an assessment</Link>
            </div>
          </div>
          <HomeHero />
        </div>
      </section>

      <section aria-labelledby="programmes" className="mx-auto mt-24 max-w-7xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 id="programmes" className="max-w-[16ch] text-[clamp(1.75rem,3.5vw,2.75rem)]">Four programmes, one approach.</h2>
          <Link to="/programmes" className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-accent">All programmes <Arrow className="size-4" /></Link>
        </div>
        <ul className="mt-8 border-t border-line">
          {programmes.map((p) => (
            <li key={p.slug} className="border-b border-line">
              <Link to={`/programmes/${p.slug}`} className="group grid min-h-24 items-center gap-x-8 gap-y-1 py-6 transition-colors duration-200 hover-fine:bg-wash sm:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)_auto] sm:px-3">
                <span className="font-display text-[clamp(1.375rem,2.4vw,2rem)]">{p.name}</span>
                <span className="text-ink-muted">{p.short}</span>
                <Arrow className="hidden size-6 transition-transform duration-300 ease-[var(--ease-out)] group-hover:translate-x-1 sm:block" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="journey" className="mx-auto mt-24 max-w-7xl px-4 sm:px-6">
        <div className="rounded-panel bg-surface p-6 shadow-[0_0_0_1px_var(--line)] sm:p-10">
          <h2 id="journey" className="max-w-[20ch] text-[clamp(1.75rem,3.5vw,2.75rem)]">Twelve weeks after knee surgery, in five steps.</h2>
          <p className="mt-3 max-w-[56ch] text-ink-muted">Scroll through an example recovery and watch movement return. {journeyNote}</p>
          <ol className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-5">
            {chapters.map((c, i) => (
              <li key={c.id} className="flex flex-col items-center gap-2 text-center">
                <Figure pose={poses[c.pose]} className="w-full max-w-36" />
                <span className="tabular inline-flex items-center gap-1.5 text-sm font-semibold"><span className="size-2.5 rounded-full" style={{ background: `var(--band-${i + 1})` }} aria-hidden />Weeks {c.weeks[0]}–{c.weeks[1]}</span>
                <span className="text-sm">{c.title}</span>
              </li>
            ))}
          </ol>
          <Link to="/journey" className={`${btn.primary} mt-8`}>Start the journey <Arrow className="size-4" /></Link>
        </div>
      </section>

      <section aria-labelledby="inside" className="mx-auto mt-24 grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-2 md:items-center">
        <div>
          <h2 id="inside" className="text-[clamp(1.75rem,3.5vw,2.75rem)]">Built for getting moving again.</h2>
          <p className="mt-3 max-w-[48ch] text-ink-muted">A rehab gym, a warm hydrotherapy pool, private treatment rooms and a walking lab, all on one step-free floor.</p>
          <Link to="/facilities" className={`${btn.secondary} mt-6`}>Explore the floor plan</Link>
        </div>
        <svg viewBox="0 0 1000 600" className="w-full" aria-hidden>
          {rooms.map((r, i) => (
            <g key={r.id}>
              <rect x={r.rect.x} y={r.rect.y} width={r.rect.w} height={r.rect.h} rx="22" fill="var(--surface)" stroke="var(--line-strong)" strokeWidth="3" />
              <rect x={r.rect.x + 18} y={r.rect.y + 18} width="34" height="8" rx="4" fill={`var(--band-${(i % 5) + 1})`} />
              <text x={r.rect.x + 18} y={r.rect.y + 76} fill="var(--ink)" fontSize="40" fontWeight="600" fontFamily="var(--font-display-stack)">{r.name}</text>
            </g>
          ))}
        </svg>
      </section>
    </>
  )
}
