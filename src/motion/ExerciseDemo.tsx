import type { Exercise } from '../content/types'
import { Figure } from '../figure/Figure'
import { poses } from '../figure/pose'
// Static for now; Task 7 animates the poses with a pause control.
export function ExerciseDemo({ exercise }: { exercise: Exercise }) {
  return <div className="rounded-card bg-wash p-3"><Figure pose={poses[exercise.poses[1] ?? exercise.poses[0]]} className="w-full" title={`${exercise.name}, example position`} /></div>
}
