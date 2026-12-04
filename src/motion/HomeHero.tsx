import { useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { Figure } from '../figure/Figure'
import { lerpPose, poses } from '../figure/pose'
import { useMotion } from '../design/store'

gsap.registerPlugin(useGSAP)

/** The home page's one strong moment: the figure draws itself, then takes one step. Plays once per visit. */
export function HomeHero() {
  const { level, tempo } = useMotion()
  const root = useRef<HTMLDivElement>(null)
  const full = level === 'full'
  const [t, setT] = useState(full ? 0 : 1)

  useGSAP(() => {
    if (!full) { setT(1); return }
    const s = { t: 0 }
    // draw (CSS, ~0.8s) → step (0.7s, on-screen morph = ease-in-out)
    gsap.to(s, { t: 1, duration: 0.7 * tempo, delay: 0.85 * tempo, ease: 'power3.inOut', onUpdate: () => setT(s.t) })
  }, { scope: root, dependencies: [full] })

  return (
    <div ref={root} className="relative flex items-end justify-center px-6 pb-6 pt-2 md:pt-10">
      <Figure pose={lerpPose(poses.stand, poses['walk-a'], t)} className={`w-[min(70%,22rem)] [--figure-stroke:var(--on-field)] ${full ? 'draw-in' : ''}`} title="A line drawing of a person stepping forward" />
    </div>
  )
}
