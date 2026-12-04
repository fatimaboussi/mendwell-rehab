import type { Exercise } from './types'
import { src } from './sources'

export const exerciseSafety = 'Example movement. Only do exercises your own therapist has given you. Stop if it hurts.'

// Steps paraphrased from NHS Live Well exercise pages.
export const exercises: Exercise[] = [
  { slug: 'sit-to-stand', name: 'Sit-to-stand', position: 'Sitting', helps: 'Leg strength for getting up from a chair', reps: '5 slow repetitions', poses: ['sit', 'sit-lean', 'stand-chair', 'sit-lean'], source: src.strength,
    steps: ['Sit near the front of a sturdy chair, feet hip-width apart, leaning forward slightly.', 'Stand up slowly using your legs rather than your arms, looking ahead.', 'Stand tall, then lower yourself back down slowly.'] },
  { slug: 'hip-marching', name: 'Hip marching', position: 'Sitting', helps: 'Hip and thigh strength and flexibility', reps: '5 lifts each leg', poses: ['sit', 'sit-march', 'sit'], source: src.sitting,
    steps: ['Sit upright without leaning back, holding the sides of the chair.', 'Lift one knee as far as feels comfortable, then put the foot down with control.', 'Swap legs.'] },
  { slug: 'ankle-stretch', name: 'Ankle stretch', position: 'Sitting', helps: 'Ankle flexibility and circulation', reps: '2 sets of 5 each foot', poses: ['sit', 'sit-leg-out', 'sit-toes-back', 'sit-leg-out'], source: src.sitting,
    steps: ['Sit upright and hold the chair. Straighten one leg with the foot off the floor.', 'Point your toes away from you.', 'Then point them back towards you.'] },
  { slug: 'calf-raises', name: 'Calf raises', position: 'Standing', helps: 'Calf strength and balance', reps: '5 slow raises', poses: ['stand', 'calf-up', 'stand'], source: src.strength,
    steps: ['Rest your hands on the back of a chair.', 'Lift both heels as far as feels comfortable, slowly and with control.', 'Lower back down.'] },
  { slug: 'leg-extension', name: 'Leg extension', position: 'Standing', helps: 'Back of the thigh and buttock strength', reps: '5 each leg, hold up to 5 seconds', poses: ['stand', 'leg-back', 'stand'], source: src.strength,
    steps: ['Hold the back of a chair and stand tall.', 'Take one straight leg backwards without arching your back.', 'Return, then swap legs.'] },
  { slug: 'step-up', name: 'Step-up', position: 'Standing', helps: 'Balance and stair confidence', reps: 'Up to 5 each leg', poses: ['stand', 'step-up', 'stairs-b', 'stand'], source: src.balance,
    steps: ['Use a step with a rail or wall nearby for support.', 'Step up with one leg, then bring the other to join it.', 'Step down slowly and with control.'] },
]
