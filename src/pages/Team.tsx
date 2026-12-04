import { useState } from 'react'
import { programmes } from '../content/programmes'
import { therapists } from '../content/therapists'
import type { ProgrammeSlug } from '../content/types'
import { filterTherapists } from '../lib/filter'
import { Monogram, PageHeader } from '../components/ui'
import { useTitle } from '../useTitle'

export function Team() {
  useTitle('Team')
  const [f, setF] = useState<ProgrammeSlug | 'all'>('all')
  const list = filterTherapists(therapists, f)
  const options: { value: ProgrammeSlug | 'all'; label: string }[] = [{ value: 'all', label: 'Everyone' }, ...programmes.map((p) => ({ value: p.slug, label: p.name }))]
  return (
    <>
      <PageHeader title="The team" lead="These people are fictional, made up for this demo. Real therapists would list their registration here." />
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <fieldset>
          <legend className="mb-2 text-sm font-semibold text-ink-muted">Show therapists for</legend>
          <div className="flex flex-wrap gap-2">
            {options.map((o) => (
              <label key={o.value} className="press relative inline-flex min-h-11 cursor-pointer items-center rounded-full px-4 font-medium shadow-[0_0_0_1px_var(--line-strong)] hover-fine:bg-wash has-checked:bg-ink has-checked:text-ground has-checked:shadow-none has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent">
                <input type="radio" name="team-filter" className="absolute opacity-0" checked={f === o.value} onChange={() => setF(o.value)} />{o.label}
              </label>
            ))}
          </div>
        </fieldset>
        <p className="mt-4 text-sm text-ink-muted" aria-live="polite">{list.length === 1 ? '1 therapist' : `${list.length} therapists`}</p>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((t, i) => (
            <li key={t.id} className="flex gap-5 rounded-card bg-surface p-6 shadow-[0_0_0_1px_var(--line)]">
              <Monogram initials={t.initials} band={(i % 5) + 1} />
              <div className="min-w-0">
                <h2 className="font-display text-xl [overflow-wrap:anywhere]">{t.name}</h2>
                <p className="text-sm font-medium text-accent">{t.role}</p>
                <p className="mt-2 text-ink-muted">{t.bio}</p>
                <p className="mt-3 flex flex-wrap gap-1.5">{t.programmes.map((s) => <span key={s} className="rounded-full bg-wash px-2.5 py-0.5 text-xs font-medium">{programmes.find((p) => p.slug === s)!.name}</span>)}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
