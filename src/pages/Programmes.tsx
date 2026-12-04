import { Link } from 'react-router-dom'
import { programmes } from '../content/programmes'
import { Arrow, Check } from '../components/Icons'
import { PageHeader } from '../components/ui'
import { useTitle } from '../useTitle'

export function Programmes() {
  useTitle('Programmes')
  return (
    <>
      <PageHeader title="Programmes" lead="Each programme starts with an assessment and a plan built around your goals. These pages describe what usually happens. Your own plan may differ." />
      <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:px-6 lg:grid-cols-2">
        {programmes.map((p) => (
          <article key={p.slug} className="flex flex-col gap-5 rounded-panel bg-surface p-7 shadow-[0_0_0_1px_var(--line)] sm:p-9">
            <h2 className="text-[clamp(1.75rem,3vw,2.5rem)]">{p.name}</h2>
            <p className="text-lg text-ink-muted">{p.short}</p>
            <ul className="grid gap-2">
              {p.forWho.map((f) => <li key={f} className="flex gap-2.5"><Check className="mt-1 size-4 shrink-0 text-accent" />{f}</li>)}
            </ul>
            <Link to={`/programmes/${p.slug}`} className="mt-auto inline-flex min-h-11 items-center gap-1.5 self-start font-semibold text-accent">About {p.name.toLowerCase()} rehab <Arrow className="size-4" /></Link>
          </article>
        ))}
      </div>
    </>
  )
}
