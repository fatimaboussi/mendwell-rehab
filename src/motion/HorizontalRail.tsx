import { useEffect, useRef, useState, type ReactNode } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { useMotion } from '../design/store'

gsap.registerPlugin(ScrollTrigger, useGSAP)

/** Pinned section whose panels slide sideways as you scroll down (ease: none, so scroll and position stay 1:1).
 *  Below 768px or with reduced/off motion it becomes a normal vertical stack. */
export function HorizontalRail({ title, lead, children, id }: { title: ReactNode; lead?: string; children: ReactNode; id: string }) {
  const root = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const { level } = useMotion()
  const [wide, setWide] = useState(() => matchMedia('(min-width: 768px)').matches)
  useEffect(() => { const mq = matchMedia('(min-width: 768px)'); const on = () => setWide(mq.matches); mq.addEventListener('change', on); return () => mq.removeEventListener('change', on) }, [])
  const rail = level === 'full' && wide

  useGSAP(() => {
    if (!rail || !track.current) return
    const distance = () => track.current!.scrollWidth - window.innerWidth
    gsap.to(track.current, { x: () => -distance(), ease: 'none',
      scrollTrigger: { trigger: root.current, start: 'top top', end: () => `+=${distance()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true } })
  }, { scope: root, dependencies: [rail], revertOnUpdate: true })

  return (
    <section ref={root} aria-labelledby={id} className={rail ? 'flex h-dvh flex-col justify-center overflow-hidden' : 'py-4'}>
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
        <h2 id={id} className="max-w-[20ch] text-[clamp(2rem,4.5vw,3.5rem)]">{title}</h2>
        {lead && <p className="mt-3 max-w-[52ch] text-lg text-ink-muted">{lead}</p>}
      </div>
      <div ref={track} className={rail ? 'mt-10 flex w-max gap-6 ps-[max(1rem,calc((100vw-80rem)/2+1.5rem))] pe-[10vw]' : 'mx-auto mt-8 grid max-w-7xl gap-5 px-4 sm:px-6'}>
        {children}
      </div>
    </section>
  )
}
