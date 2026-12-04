import { chapters } from '../content/journey'
import { Figure } from '../figure/Figure'
import { lerpPose, poses } from '../figure/pose'

const lerp = (a: number, b: number, t: number) => a + (b - a) * t

/** Everything the story shows for a given chapter index + morph (0–1 toward the next chapter). */
export function Stage({ index, morph, figureClass = '' }: { index: number; morph: number; figureClass?: string }) {
  const c = chapters[index], n = chapters[Math.min(index + 1, chapters.length - 1)]
  const pose = lerpPose(poses[c.pose], poses[n.pose], morph)
  const bend = Math.round(lerp(c.kneeBend, n.kneeBend, morph))
  const week = Math.round(lerp(c.weeks[0], n.weeks[0], morph))
  return (
    <div className="grid h-full grid-rows-[1fr_auto] gap-4">
      <div className="relative grid place-items-center">
        <Figure pose={pose} className={`h-full max-h-[52vh] w-auto ${figureClass}`} />
        <p className="absolute start-0 top-0 font-display text-[clamp(2.5rem,6vw,4.5rem)] leading-none" aria-hidden>
          <span className="text-base font-medium text-ink-muted">Week</span><br /><span className="tabular">{week}</span>
        </p>
        <KneeGauge degrees={bend} />
      </div>
      <ProgressBars upTo={index + morph} />
    </div>
  )
}

export function KneeGauge({ degrees }: { degrees: number }) {
  const max = 135, r = 44, f = Math.min(1, degrees / max)
  const arc = Math.PI * r // semicircle length
  return (
    <figure className="absolute end-0 top-0 grid w-32 justify-items-center text-center" aria-hidden>
      <svg viewBox="0 0 110 64" className="w-full">
        <path d="M11 58 A44 44 0 0 1 99 58" fill="none" stroke="var(--line)" strokeWidth="10" strokeLinecap="round" />
        <path d="M11 58 A44 44 0 0 1 99 58" fill="none" stroke="var(--band-3)" strokeWidth="10" strokeLinecap="round" strokeDasharray={`${arc * f} ${arc}`} />
      </svg>
      <span className="tabular -mt-5 font-display text-2xl">{degrees}°</span>
      <figcaption className="text-xs text-ink-muted">Knee bend <span className="font-semibold">DEMO</span></figcaption>
    </figure>
  )
}

export function ProgressBars({ upTo }: { upTo: number }) {
  return (
    <div aria-hidden className="rounded-card bg-surface p-4 shadow-[0_0_0_1px_var(--line)]">
      <p className="text-sm font-semibold">Example progress <span className="font-normal text-ink-muted">(DEMO DATA)</span></p>
      <div className="mt-2 flex h-20 items-end gap-2">
        {chapters.map((c, i) => {
          const fill = Math.min(1, Math.max(0, upTo - i + 1))
          return (
            <div key={c.id} className="flex h-full flex-1 flex-col justify-end">
              <div className="w-full origin-bottom rounded-t-[8px] rounded-b-[3px]" style={{ height: `${c.progress}%`, background: `var(--band-${i + 1})`, transform: `scaleY(${fill})` }} />
              <span className="tabular mt-1 text-center text-[0.6875rem] text-ink-muted">W{c.weeks[1]}</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

/** Text for one chapter. It never moves; swaps fade (see .swap in index.css). */
export function ChapterText({ index, headingLevel = 2 }: { index: number; headingLevel?: 2 | 3 }) {
  const c = chapters[index]
  const H = headingLevel === 2 ? 'h2' : 'h3'
  return (
    <div>
      <p className="tabular inline-flex items-center gap-2 text-sm font-semibold"><span className="size-2.5 rounded-full" style={{ background: `var(--band-${index + 1})` }} aria-hidden />Weeks {c.weeks[0]}–{c.weeks[1]}</p>
      <H className="mt-2 text-[clamp(2rem,4vw,3.25rem)]">{c.title}</H>
      <p className="mt-4 max-w-[42ch] text-lg">{c.body}</p>
      <ul className="mt-5 grid gap-2">
        {c.milestones.map((m) => <li key={m} className="flex items-center gap-3"><span className="size-2 shrink-0 rounded-full" style={{ background: `var(--band-${index + 1})` }} />{m}</li>)}
      </ul>
      <p className="mt-6 text-sm font-medium text-ink-muted">Knee bend in this example: about {c.kneeBend}°</p>
    </div>
  )
}
