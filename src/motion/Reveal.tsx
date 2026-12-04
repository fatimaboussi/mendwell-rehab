import { useRef, type ElementType, type ReactNode } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'
import { useMotion } from '../design/store'

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP)

/** Heading whose lines rise from behind a mask once, as it scrolls into view. It settles before anyone reads it. */
export function Reveal({ as: Tag = 'h2', className, id, children }: { as?: ElementType; className?: string; id?: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null)
  const { level, tempo } = useMotion()
  useGSAP(() => {
    if (level !== 'full' || !ref.current) return
    SplitText.create(ref.current, {
      type: 'lines', mask: 'lines', autoSplit: true, aria: 'auto',
      onSplit: (self) => gsap.from(self.lines, {
        yPercent: 110, duration: 0.9 * tempo, ease: 'expo.out', stagger: 0.08,
        scrollTrigger: { trigger: ref.current, start: 'top 88%', once: true },
      }),
    })
  }, { scope: ref, dependencies: [level, tempo], revertOnUpdate: true })
  return <Tag ref={ref} id={id} className={className}>{children}</Tag>
}
