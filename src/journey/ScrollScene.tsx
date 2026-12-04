import { useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { chapters } from '../content/journey'
import { useDesign } from '../design/store'
import { chapterAt } from './resolve'
import { ChapterText, Stage } from './Stage'

gsap.registerPlugin(ScrollTrigger, useGSAP)

/** Style A: GSAP pins the scene and scrubs one progress value with the scroll (rewinds on scroll up). */
export function ScrollScene() {
  const root = useRef<HTMLDivElement>(null)
  const [p, setP] = useState(0)
  const { design } = useDesign()
  const { index, morph } = chapterAt(p, chapters.length)

  useGSAP(() => {
    const state = { p: 0 }
    gsap.to(state, {
      p: 1,
      ease: 'none',
      onUpdate: () => setP(state.p),
      scrollTrigger: { trigger: root.current, start: 'top top', end: `+=${chapters.length * 90}%`, pin: true, scrub: 0.5, id: 'journey' },
    })
  }, { scope: root })

  // text size, font and theme change layout: recalculate pin positions
  useGSAP(() => { requestAnimationFrame(() => ScrollTrigger.refresh()) }, { dependencies: [design.size, design.font, design.theme] })

  return (
    <div ref={root} className="scene-a h-dvh">
      <div className="mx-auto grid h-full max-w-7xl items-center gap-8 px-4 pb-6 pt-24 sm:px-6 md:grid-cols-[0.9fr_1.1fr]">
        <div key={index} className="swap order-2 md:order-1" aria-live="polite"><ChapterText index={index} /></div>
        <div className="order-1 h-[46vh] md:order-2 md:h-[70vh]"><Stage index={index} morph={morph} /></div>
      </div>
    </div>
  )
}
