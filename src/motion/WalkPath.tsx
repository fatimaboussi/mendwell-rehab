import { useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { Figure } from '../figure/Figure'
import { lerpPose, poses } from '../figure/pose'
import { useMotion } from '../design/store'

gsap.registerPlugin(ScrollTrigger, useGSAP)

const D = 'M40 300 C 220 300, 260 120, 460 150 S 720 330, 900 230 S 1080 90, 1160 110'
const marks = [{ at: 0, label: 'Week 0', note: 'Crutches' }, { at: 0.5, label: 'Week 6', note: 'Walking without aids' }, { at: 1, label: 'Week 12', note: 'Stairs and everyday life' }]

/** Pinned: a path draws itself with the scroll while the figure walks along it, passing week markers. */
export function WalkPath() {
  const root = useRef<HTMLDivElement>(null)
  const path = useRef<SVGPathElement>(null)
  const { level } = useMotion()
  const animated = level === 'full'
  const [p, setP] = useState(animated ? 0 : 1)
  const [len, setLen] = useState(0)

  useGSAP(() => {
    if (path.current) setLen(path.current.getTotalLength())
    if (!animated) { setP(1); return }
    const s = { p: 0 }
    gsap.to(s, { p: 1, ease: 'none', onUpdate: () => setP(s.p),
      scrollTrigger: { trigger: root.current, start: 'top top', end: '+=180%', pin: true, scrub: 0.6 } })
  }, { scope: root, dependencies: [animated], revertOnUpdate: true })

  const pt = useMemo(() => (path.current && len ? path.current.getPointAtLength(len * p) : { x: 40, y: 300 }), [p, len])
  const stride = Math.abs(Math.sin(p * Math.PI * 9)) // walk cycle, 9 steps along the path
  const pose = p >= 1 ? poses.stand : lerpPose(poses['walk-a'], poses['walk-b'], stride)

  return (
    <section ref={root} aria-labelledby="road-h" className="walkpath grid h-dvh content-center overflow-hidden pt-20">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6">
        <h2 id="road-h" className="max-w-[18ch] text-[clamp(2rem,4.5vw,3.5rem)]">The road from week 0 to week 12.</h2>
        <p className="mt-3 max-w-[52ch] text-lg text-ink-muted">{animated ? 'Keep scrolling and walk it.' : 'An example path after knee surgery.'} Every recovery is different.</p>
        <div className="relative mt-8">
        <svg viewBox="0 0 1200 400" className="w-full overflow-visible" aria-hidden>
          <path d={D} fill="none" stroke="var(--line-strong)" strokeWidth="3" strokeDasharray="2 12" strokeLinecap="round" />
          <path ref={path} d={D} fill="none" stroke="var(--accent)" strokeWidth="6" strokeLinecap="round" strokeDasharray={len || 1} strokeDashoffset={(len || 1) * (1 - p)} />
          {marks.map((m) => {
            const q = path.current && len ? path.current.getPointAtLength(len * m.at) : { x: 40 + m.at * 1120, y: 200 }
            const passed = p >= m.at - 0.001
            const anchor = m.at === 0 ? 'start' : m.at === 1 ? 'end' : 'middle'
            const dx = m.at === 0 ? -10 : m.at === 1 ? 10 : 0
            return (
              <g key={m.label} style={{ opacity: passed ? 1 : 0.35, transition: 'opacity 300ms ease' }}>
                <circle cx={q.x} cy={q.y} r="11" fill={passed ? 'var(--accent)' : 'var(--surface)'} stroke="var(--accent)" strokeWidth="3" />
                <text x={q.x + dx} y={q.y + 44} textAnchor={anchor} fill="var(--ink)" fontSize="22" fontWeight="600" fontFamily="var(--font-display-stack)">{m.label}</text>
                <text x={q.x + dx} y={q.y + 70} textAnchor={anchor} fill="var(--ink-muted)" fontSize="17">{m.note}</text>
              </g>
            )
          })}
        </svg>
        {/* figure as an HTML overlay positioned in the path's coordinate space */}
        <div aria-hidden className="pointer-events-none absolute w-[11%] -translate-x-1/2 -translate-y-[92%]" style={{ left: `${(pt.x / 1200) * 100}%`, top: `${(pt.y / 400) * 100}%` }}>
          <Figure pose={pose} className="w-full" />
        </div>
        </div>
      </div>
    </section>
  )
}
