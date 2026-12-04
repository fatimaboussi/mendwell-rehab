import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { journeyNote } from '../content/journey'
import { src } from '../content/sources'
import { useDesign, useMotion } from '../design/store'
import { ChapterScene } from '../journey/ChapterScene'
import { CssScene } from '../journey/CssScene'
import { resolveStory, supportsScrollTimeline } from '../journey/resolve'
import { ScrollScene } from '../journey/ScrollScene'
import { StyleSwitch } from '../journey/StyleSwitch'
import { Arrow, Info } from '../components/Icons'
import { btn, Sources } from '../components/ui'
import { useTitle } from '../useTitle'

export function Journey() {
  useTitle('Your recovery journey')
  const { design } = useDesign()
  const { level } = useMotion()
  const [narrow, setNarrow] = useState(() => matchMedia('(max-width: 767px)').matches)
  useEffect(() => {
    const mq = matchMedia('(max-width: 767px)'); const on = () => setNarrow(mq.matches)
    mq.addEventListener('change', on); return () => mq.removeEventListener('change', on)
  }, [])
  const { render, note } = resolveStory(design.story, level, supportsScrollTimeline(), narrow)
  const skip = () => { const el = document.getElementById('after-story'); el?.scrollIntoView({ block: 'start' }); el?.focus() }

  return (
    <>
      <header className="mx-auto max-w-7xl px-4 pb-10 pt-10 sm:px-6 sm:pt-16">
        <p className="text-sm font-semibold text-accent">After knee surgery</p>
        <h1 className="mt-2 max-w-[16ch] text-[clamp(2.5rem,6vw,4.75rem)]">Your recovery journey</h1>
        <p className="mt-4 max-w-[54ch] text-lg text-ink-muted">Twelve weeks after a knee replacement, step by step. Scroll down and watch movement return. {journeyNote}</p>
        <div className="mt-8 flex flex-wrap items-end gap-x-6 gap-y-4">
          <StyleSwitch />
          <button type="button" onClick={skip} className="min-h-11 font-semibold text-accent underline underline-offset-4">Skip the story</button>
        </div>
        {note && <p className="mt-4 flex max-w-[60ch] items-start gap-2 text-sm text-ink-muted" role="status"><Info className="mt-0.5 size-4 shrink-0" />{note}</p>}
      </header>

      <div key={render}>
        {render === 'scroll' && <ScrollScene />}
        {render === 'css' && <CssScene />}
        {render === 'chapters' && <ChapterScene />}
      </div>

      <section id="after-story" tabIndex={-1} aria-labelledby="after-h" className="mx-auto mt-16 max-w-7xl px-4 outline-none sm:px-6">
        <div className="grid gap-8 rounded-panel bg-field p-8 text-on-field shadow-[0_0_0_1px_var(--line)] sm:p-12 md:grid-cols-[1.4fr_1fr] md:items-end">
          <div>
            <h2 id="after-h" className="text-[clamp(1.75rem,3.5vw,2.75rem)]">Every journey is different. Yours starts with a conversation.</h2>
            <p className="mt-3 max-w-[48ch] opacity-85">Full recovery from a knee replacement can take several months or longer. A therapist helps you set the pace.</p>
          </div>
          <div className="flex flex-wrap gap-3 md:justify-end"><Link to="/assessment?programme=after-surgery" className={btn.fieldPrimary}>Request an assessment <Arrow className="size-4" /></Link></div>
        </div>
        <div className="mt-6"><Sources sources={[src.knee]} /></div>
      </section>
    </>
  )
}
