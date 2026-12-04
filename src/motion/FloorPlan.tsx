import { rooms } from '../content/rooms'

const W = 1000, H = 600
/** Zooms toward the selected room (spatial consistency). CSS transition on one <g>: interruptible, compositor-friendly. */
export function FloorPlan({ active }: { active: string }) {
  const r = rooms.find((x) => x.id === active)!.rect
  const scale = Math.min(1.55, (W * 0.8) / r.w, (H * 0.8) / r.h)
  const cx = r.x + r.w / 2, cy = r.y + r.h / 2
  // keep the zoomed plan inside the frame
  const tx = Math.min(0, Math.max(W - W * scale, W / 2 - cx * scale))
  const ty = Math.min(0, Math.max(H - H * scale, H / 2 - cy * scale))
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="w-full overflow-hidden rounded-card" role="img" aria-label={`Floor plan. ${rooms.find((x) => x.id === active)?.name} is selected.`}>
      <rect width={W} height={H} fill="var(--wash)" />
      <g className="plan-zoom" style={{ transform: `translate(${tx}px, ${ty}px) scale(${scale})` }}>
        {rooms.map((room, i) => {
          const on = room.id === active
          return (
            <g key={room.id}>
              <rect x={room.rect.x} y={room.rect.y} width={room.rect.w} height={room.rect.h} rx="22" className="plan-room" fill={on ? 'var(--accent)' : 'var(--surface)'} stroke={on ? 'var(--accent)' : 'var(--line-strong)'} strokeWidth="3" />
              <rect x={room.rect.x + 18} y={room.rect.y + 18} width="34" height="8" rx="4" fill={on ? 'var(--on-accent)' : `var(--band-${(i % 5) + 1})`} />
              <text x={room.rect.x + 18} y={room.rect.y + 58} fill={on ? 'var(--on-accent)' : 'var(--ink)'} fontSize="26" fontWeight="600" fontFamily="var(--font-display-stack)">{room.name}</text>
            </g>
          )
        })}
      </g>
    </svg>
  )
}
