import { chapters } from '../content/journey'
import { Figure } from '../figure/Figure'
import { poses } from '../figure/pose'
import { ChapterText, KneeGauge } from './Stage'
import '../styles/journey-css.css'

/** Style B: no JavaScript animation. Each chapter names a view timeline (--c0 … --c4);
 *  figure layers, gauge, week and bars animate against those timelines in CSS. */
export function CssScene() {
  return (
    <div className="css-scene mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-[0.9fr_1.1fr]">
      <ol className="order-2 md:order-1">
        {chapters.map((c, i) => (
          <li key={c.id} className={`css-ch css-ch-${i} flex min-h-[85vh] items-center py-12`}><ChapterText index={i} /></li>
        ))}
      </ol>
      <div className="order-1 md:order-2">
        <div className="sticky top-20 grid h-[calc(100dvh-6rem)] grid-rows-[1fr_auto] gap-4">
          <div className="relative">
            {chapters.map((c, i) => (
              <div key={c.id} className={`css-layer css-layer-${i} absolute inset-0 grid place-items-center`}>
                <Figure pose={poses[c.pose]} className="h-full max-h-[52vh] w-auto" />
                <p className="absolute start-0 top-0 font-display text-[clamp(2.5rem,6vw,4.5rem)] leading-none" aria-hidden><span className="text-base font-medium text-ink-muted">Week</span><br /><span className="tabular">{c.weeks[0]}</span></p>
                <KneeGauge degrees={c.kneeBend} />
              </div>
            ))}
          </div>
          <div aria-hidden className="rounded-card bg-surface p-4 shadow-[0_0_0_1px_var(--line)]">
            <p className="text-sm font-semibold">Example progress <span className="font-normal text-ink-muted">(DEMO DATA)</span></p>
            <div className="mt-2 flex h-20 items-end gap-2">
              {chapters.map((c, i) => (
                <div key={c.id} className="flex h-full flex-1 flex-col justify-end">
                  <div className={`css-bar css-bar-${i} w-full origin-bottom rounded-t-[8px] rounded-b-[3px]`} style={{ height: `${c.progress}%`, background: `var(--band-${i + 1})` }} />
                  <span className="tabular mt-1 text-center text-[0.6875rem] text-ink-muted">W{c.weeks[1]}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
