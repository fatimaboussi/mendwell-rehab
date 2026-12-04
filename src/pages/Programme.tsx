import { Link, useParams } from 'react-router-dom'
import { exercises } from '../content/exercises'
import { programmeBySlug } from '../content/programmes'
import { Figure } from '../figure/Figure'
import { poses } from '../figure/pose'
import { Arrow } from '../components/Icons'
import { btn, Sources } from '../components/ui'
import { useTitle } from '../useTitle'
import { NotFound } from './NotFound'

export function Programme() {
  const { slug = '' } = useParams()
  const p = programmeBySlug[slug as keyof typeof programmeBySlug]
  useTitle(p ? p.name : 'Page not found')
  if (!p) return <NotFound />
  const ex = exercises.filter((e) => p.exerciseSlugs.includes(e.slug))
  return (
    <article className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 sm:pt-16">
      <nav aria-label="Breadcrumb" className="text-sm text-ink-muted"><Link to="/programmes" className="underline">Programmes</Link> <span aria-hidden>/</span> {p.name}</nav>
      <h1 className="mt-3 text-[clamp(2.5rem,6vw,4.5rem)]">{p.name}</h1>
      <p className="mt-3 max-w-[50ch] text-xl text-ink-muted">{p.short}</p>

      <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_1fr]">
        <section aria-labelledby="who"><h2 id="who" className="text-2xl">Who it’s for</h2>
          <ul className="mt-4 grid gap-3">{p.forWho.map((f) => <li key={f} className="rounded-card bg-surface px-5 py-4 shadow-[0_0_0_1px_var(--line)]">{f}</li>)}</ul></section>
        <section aria-labelledby="sessions"><h2 id="sessions" className="text-2xl">What sessions look like</h2>
          <ul className="mt-4 grid gap-3">{p.sessions.map((s) => <li key={s} className="rounded-card bg-surface px-5 py-4 shadow-[0_0_0_1px_var(--line)]">{s}</li>)}</ul></section>
      </div>

      <section aria-labelledby="path" className="mt-16">
        <h2 id="path" className="text-2xl">An example path</h2>
        <p className="mt-2 text-ink-muted">Every recovery is different. Your therapist sets the pace with you.</p>
        <ol className="mt-6 grid gap-4 md:grid-cols-3">
          {p.path.map((s, i) => (
            <li key={s.weeks} className="rounded-card bg-surface p-6 shadow-[0_0_0_1px_var(--line)]">
              <span className="mb-3 block h-2 w-10 rounded-full" style={{ background: `var(--band-${i * 2 + 1})` }} aria-hidden />
              <p className="tabular text-sm font-semibold text-ink-muted">{s.weeks}</p><p className="mt-1 font-display text-xl">{s.focus}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="ex" className="mt-16">
        <h2 id="ex" className="text-2xl">Example exercises</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-3">
          {ex.map((e) => (
            <li key={e.slug}><Link to={`/exercises#${e.slug}`} className="group flex items-center gap-4 rounded-card bg-surface p-4 shadow-[0_0_0_1px_var(--line)] hover-fine:shadow-[0_0_0_1.5px_var(--accent)]">
              <Figure pose={poses[e.poses[1] ?? e.poses[0]]} className="w-20 shrink-0" /><span><span className="block font-semibold">{e.name}</span><span className="text-sm text-ink-muted">{e.position}</span></span>
            </Link></li>
          ))}
        </ul>
      </section>

      <div className="mt-16 flex flex-wrap items-center justify-between gap-6 rounded-panel bg-field p-8 text-on-field shadow-[0_0_0_1px_var(--line)]">
        <p className="font-display text-2xl">Not sure this is the right programme?</p>
        <Link to={`/assessment?programme=${p.slug}`} className={btn.fieldPrimary}>Request an assessment <Arrow className="size-4" /></Link>
      </div>
      <div className="mt-6"><Sources sources={p.sources} /></div>
    </article>
  )
}
