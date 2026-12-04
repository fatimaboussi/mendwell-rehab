import type { Chapter } from './types'
import { src } from './sources'

// An example journey after a total knee replacement. Paraphrased from the NHS recovery page.
// kneeBend and progress are illustrative DEMO values, not targets.
export const chapters: Chapter[] = [
  { id: 'home', weeks: [0, 1], title: 'Going home', pose: 'crutches', kneeBend: 40, progress: 12, source: src.knee,
    body: 'Physios help people start walking soon after the operation. Many go home within a few days, walking with crutches or a frame.',
    milestones: ['First steps with crutches', 'A home exercise plan from the physio', 'Leg raised to ease swelling'] },
  { id: 'protect', weeks: [2, 3], title: 'Protect and settle', pose: 'stand', kneeBend: 65, progress: 28, source: src.knee,
    body: 'Stitches or clips usually come out around day 10. Daily exercises keep the knee moving while the swelling settles.',
    milestones: ['Stitches out', 'Gentle bending and straightening', 'Short walks around the home'] },
  { id: 'restore', weeks: [4, 6], title: 'Restore movement', pose: 'walk-a', kneeBend: 90, progress: 52, source: src.knee,
    body: 'People often move from two crutches to one, then a walking stick. A check-up around week 6 looks at how the knee is doing.',
    milestones: ['One crutch, then a stick', 'Bending past a right angle', 'Six-week check-up'] },
  { id: 'strength', weeks: [7, 9], title: 'Build strength', pose: 'walk-b', kneeBend: 105, progress: 74, source: src.knee,
    body: 'Some people walk without an aid from around six weeks, if they feel ready. Strength and balance work becomes the focus.',
    milestones: ['Walking without an aid', 'Step-ups and sit-to-stands', 'Longer walks outside'] },
  { id: 'life', weeks: [10, 12], title: 'Back to everyday life', pose: 'stairs-a', kneeBend: 115, progress: 92, source: src.knee,
    body: 'Many people return to work between 6 and 12 weeks, depending on the job. Full recovery can take several months or longer.',
    milestones: ['Stairs with confidence', 'Back to work, if the job allows', 'Heavy lifting waits about 3 months'] },
]
export const journeyNote = 'An example journey. Every recovery is different.'
