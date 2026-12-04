import { rooms } from '../content/rooms'
// Static for now; Task 7 adds the zoom to the active room.
export function FloorPlan({ active }: { active: string }) {
  return (
    <svg viewBox="0 0 1000 600" className="w-full rounded-card" role="img" aria-label={`Floor plan. ${rooms.find((r) => r.id === active)?.name} is selected.`}>
      <rect width="1000" height="600" fill="var(--wash)" />
      {rooms.map((r, i) => {
        const on = r.id === active
        return (
          <g key={r.id}>
            <rect x={r.rect.x} y={r.rect.y} width={r.rect.w} height={r.rect.h} rx="22" fill={on ? 'var(--accent)' : 'var(--surface)'} stroke={on ? 'var(--accent)' : 'var(--line-strong)'} strokeWidth="3" />
            <rect x={r.rect.x + 18} y={r.rect.y + 18} width="34" height="8" rx="4" fill={on ? 'var(--on-accent)' : `var(--band-${(i % 5) + 1})`} />
            <text x={r.rect.x + 18} y={r.rect.y + 58} fill={on ? 'var(--on-accent)' : 'var(--ink)'} fontSize="26" fontWeight="600" fontFamily="var(--font-display-stack)">{r.name}</text>
          </g>
        )
      })}
    </svg>
  )
}
