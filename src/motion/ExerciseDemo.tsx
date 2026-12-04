import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import type { Exercise } from '../content/types'
import { Figure } from '../figure/Figure'
import { lerpPose, poses } from '../figure/pose'
import { useMotion } from '../design/store'
import { Pause, Play } from '../components/Icons'

gsap.registerPlugin(useGSAP)

/** Loops the exercise's poses (explanation). Pausable, pauses off-screen.
 *  Reduced motion: starts paused. Off: two still frames, no loop. */
export function ExerciseDemo({ exercise }: { exercise: Exercise }) {
  const { level, tempo } = useMotion()
  const root = useRef<HTMLDivElement>(null)
  const tl = useRef<gsap.core.Timeline | null>(null)
  const [pos, setPos] = useState(0) // position along the pose list, e.g. 1.4 = 40% from pose 1 to pose 2
  const [reps, setReps] = useState(0)
  const [playing, setPlaying] = useState(level === 'full')
  const [visible, setVisible] = useState(false)
  const list = exercise.poses

  useGSAP(() => {
    if (level === 'off') return
    const s = { p: 0 }
    const t = gsap.timeline({ repeat: -1, paused: true, onRepeat: () => setReps((r) => r + 1) })
    for (let i = 1; i <= list.length; i++) {
      t.to(s, { p: i, duration: 0.9 * tempo, ease: 'power2.inOut', onUpdate: () => setPos(s.p % list.length) }) // morph on screen
      t.to({}, { duration: 0.35 * tempo }) // hold each position
    }
    tl.current = t
  }, { scope: root, dependencies: [level, tempo, list.length] })

  useEffect(() => {
    const el = root.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const t = tl.current
    if (!t) return
    if (playing && visible && level !== 'off') t.play(); else t.pause()
  }, [playing, visible, level])

  if (level === 'off') {
    return (
      <div className="grid grid-cols-2 gap-2 rounded-card bg-wash p-3">
        {[list[0], list[1] ?? list[0]].map((k, i) => <Figure key={i} pose={poses[k]} className="w-full" title={`${exercise.name}, ${i === 0 ? 'start' : 'movement'} position`} />)}
      </div>
    )
  }

  const i = Math.floor(pos), next = (i + 1) % list.length
  const pose = lerpPose(poses[list[i]], poses[list[next]], pos - i)
  return (
    <div ref={root} className="rounded-card bg-wash p-3">
      <Figure pose={pose} className="w-full" title={`Animated example of ${exercise.name.toLowerCase()}`} />
      <div className="mt-2 flex items-center justify-between gap-2">
        <button type="button" aria-pressed={!playing} onClick={() => setPlaying((p) => !p)}
          className="press inline-flex min-h-11 items-center gap-2 rounded-full bg-surface px-4 text-sm font-semibold shadow-[0_0_0_1px_var(--line-strong)] hover-fine:bg-surface/70">
          {playing ? <Pause className="size-4" /> : <Play className="size-4" />}{playing ? 'Pause' : 'Play'}
        </button>
        <span className="tabular text-sm text-ink-muted" aria-live="off">Rep {reps + 1}</span>
      </div>
    </div>
  )
}
