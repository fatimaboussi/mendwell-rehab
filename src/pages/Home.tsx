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
import { Reveal } from '../motion/Reveal'
import { HorizontalRail } from '../motion/HorizontalRail'

export function Home() {
  useTitle('Recovery, one movement at a time')
  return (
    <>
      <section className="mx-auto max-w-7xl px-3 pt-3 sm:px-6 sm:pt-6">
        <div className="grid overflow-hidden rounded-panel bg-field text-on-field shadow-[0_0_0_1px_var(--line)] md:grid-cols-[1.15fr_0.85fr]">
          <div className="flex flex-col justify-center gap-6 px-6 py-12 sm:px-12 sm:py-16 lg:py-24">
            <Reveal as="h1" className="max-w-[12ch] text-[clamp(2.75rem,7vw,5.75rem)] leading-[0.98]">Recovery, one movement at a time.</Reveal>
            <p className="max-w-[44ch] text-lg opacity-85">Rehabilitation for sports injuries, life after surgery, back and neck pain, and stroke. Built around what you want to get back to.</p>
            <div className="flex flex-wrap gap-3">
              <Link to="/journey" className={btn.fieldPrimary}>See a recovery journey <Arrow className="size-4" /></Link>
              <Link to="/assessment" className={btn.fieldSecondary}>Request an assessment</Link>
            </div>
          </div>
          <HomeHero />
        </div>
      </section>

      <div className="mt-24">
        <HorizontalRail id="programmes" title="Four programmes, one approach." lead="Every programme starts with an assessment and a plan built around what you want to get back to.">
          {programmes.map((p, i) => (
            <Link key={p.slug} to={`/programmes/${p.slug}`} className="group flex min-h-[22rem] w-full flex-col justify-between gap-8 rounded-panel bg-surface p-8 shadow-[0_0_0_1px_var(--line)] transition-shadow duration-200 hover-fine:shadow-[0_0_0_2px_var(--accent)] md:w-[30rem] md:shrink-0">
              <span className="h-2 w-12 rounded-full" style={{ background: `var(--band-${(i % 4) + 2})` }} aria-hidden />
              <span>
                <span className="block font-display text-[clamp(1.75rem,3vw,2.5rem)] leading-tight">{p.name}</span>
                <span className="mt-3 block text-lg text-ink-muted">{p.short}</span>
              </span>
              <span className="inline-flex items-center gap-2 font-semibold text-accent">Explore <Arrow className="size-4 transition-transform duration-300 group-hover:translate-x-1" /></span>
            </Link>
          ))}
        </HorizontalRail>
      </div>

      <section aria-labelledby="journey" className="mx-auto mt-24 max-w-7xl px-4 sm:px-6">
        <div className="rounded-panel bg-surface p-6 shadow-[0_0_0_1px_var(--line)] sm:p-10">
          <Reveal id="journey" className="max-w-[20ch] text-[clamp(1.75rem,3.5vw,2.75rem)]">Twelve weeks after knee surgery, in five steps.</Reveal>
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
          <Reveal id="inside" className="text-[clamp(1.75rem,3.5vw,2.75rem)]">Built for getting moving again.</Reveal>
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
