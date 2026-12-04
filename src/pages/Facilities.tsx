import { useRef, useState } from 'react'
import { rooms } from '../content/rooms'
import { Check } from '../components/Icons'
import { PageHeader } from '../components/ui'
import { FloorPlan } from '../motion/FloorPlan'
import { useTitle } from '../useTitle'

export function Facilities() {
  useTitle('Facilities')
  const [active, setActive] = useState(rooms[1].id)
  const room = rooms.find((r) => r.id === active)!
  const buttons = useRef<(HTMLButtonElement | null)[]>([])
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0
    if (!d) return
    e.preventDefault()
    const n = (i + d + rooms.length) % rooms.length
    buttons.current[n]?.focus(); setActive(rooms[n].id)
  }
  return (
    <>
      <PageHeader title="Facilities" lead="Everything is on one step-free floor. Choose a room on the plan to see what’s inside." />
      <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 lg:grid-cols-[1.6fr_1fr]">
        <div className="rounded-panel bg-surface p-3 shadow-[0_0_0_1px_var(--line)] sm:p-5">
          <FloorPlan active={active} />
          <div role="tablist" aria-label="Rooms" className="mt-4 flex flex-wrap gap-2">
            {rooms.map((r, i) => (
              <button key={r.id} ref={(el) => { buttons.current[i] = el }} role="tab" aria-selected={r.id === active} aria-controls="room-panel" tabIndex={r.id === active ? 0 : -1}
                onClick={() => setActive(r.id)} onKeyDown={(e) => onKey(e, i)}
                className="press inline-flex min-h-11 items-center gap-2 rounded-full px-4 font-medium shadow-[0_0_0_1px_var(--line-strong)] hover-fine:bg-wash aria-selected:bg-ink aria-selected:text-ground aria-selected:shadow-none">
                <span className="size-2.5 rounded-full" style={{ background: `var(--band-${(i % 5) + 1})` }} aria-hidden />{r.name}
              </button>
            ))}
          </div>
        </div>
        <section id="room-panel" role="tabpanel" aria-live="polite" className="rounded-panel bg-surface p-7 shadow-[0_0_0_1px_var(--line)] sm:p-9">
          <h2 className="text-[clamp(1.75rem,3vw,2.25rem)]">{room.name}</h2>
          <p className="mt-3 text-lg text-ink-muted">{room.summary}</p>
          <ul className="mt-6 grid gap-3">{room.details.map((d) => <li key={d} className="flex gap-3"><Check className="mt-1 size-4 shrink-0 text-accent" />{d}</li>)}</ul>
        </section>
      </div>
    </>
  )
}
