import { Figure } from '../figure/Figure'
import { poses } from '../figure/pose'
// Static for now; Task 7 adds the one strong moment.
export function HomeHero() {
  return (
    <div className="relative flex items-end justify-center px-6 pb-6 pt-2 md:pt-10">
      <Figure pose={poses['walk-a']} className="w-[min(70%,22rem)] [--figure-stroke:var(--on-field)]" title="A line drawing of a person walking" />
    </div>
  )
}
