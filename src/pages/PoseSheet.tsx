import { Figure } from '../figure/Figure'
import { poses, type PoseKey } from '../figure/pose'
// Dev-only sheet for eyeballing every pose (route #/dev/poses).
export function PoseSheet() {
  return (
    <div className="grid grid-cols-5 gap-4 p-6">
      {(Object.keys(poses) as PoseKey[]).map((k) => (
        <figure key={k} className="rounded-card bg-surface p-2 shadow-soft"><Figure pose={poses[k]} kneeArc={poses[k].kneeA} className="w-full" /><figcaption className="text-center text-sm">{k}</figcaption></figure>
      ))}
    </div>
  )
}
