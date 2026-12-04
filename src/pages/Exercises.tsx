import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { exercises, exerciseSafety } from '../content/exercises'
import { ExerciseDemo } from '../motion/ExerciseDemo'
import { External } from '../components/Icons'
import { PageHeader } from '../components/ui'
import { useTitle } from '../useTitle'

export function Exercises() {
  useTitle('Example exercises')
  const { hash } = useLocation()
  useEffect(() => { if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ block: 'start' }) }, [hash])
  return (
    <>
      <PageHeader title="Example exercises" lead="Gentle movements of the kind physiotherapists often teach, described from NHS exercise guides.">
        <p className="mt-6 max-w-[60ch] rounded-card bg-field px-5 py-4 font-medium text-on-field shadow-[0_0_0_1px_var(--line)]">{exerciseSafety}</p>
      </PageHeader>
      <ul className="mx-auto grid max-w-7xl gap-5 px-4 sm:px-6 md:grid-cols-2">
        {exercises.map((e) => (
          <li key={e.slug} id={e.slug} className="scroll-mt-28 rounded-panel bg-surface p-6 shadow-[0_0_0_1px_var(--line)] sm:p-8">
            <div className="grid gap-6 sm:grid-cols-[13rem_1fr]">
              <ExerciseDemo exercise={e} />
              <div>
                <p className="text-sm font-semibold text-ink-muted">{e.position}</p>
                <h2 className="mt-1 text-2xl">{e.name}</h2>
                <p className="mt-1 text-ink-muted">{e.helps}</p>
                <ol className="mt-4 grid gap-2">
                  {e.steps.map((s, i) => <li key={s} className="flex gap-3"><span className="tabular grid size-7 shrink-0 place-items-center rounded-full bg-wash text-sm font-semibold">{i + 1}</span><span>{s}</span></li>)}
                </ol>
                <p className="mt-4 font-semibold">{e.reps}</p>
                <a href={e.source.url} target="_blank" rel="noreferrer" className="mt-2 inline-flex min-h-11 items-center gap-1 text-sm text-ink-muted underline">Source: {e.source.title}, NHS <External className="size-3.5" /><span className="sr-only">(opens in a new tab)</span></a>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </>
  )
}
