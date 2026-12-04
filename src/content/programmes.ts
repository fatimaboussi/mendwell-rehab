import type { Programme } from './types'
import { src } from './sources'

export const programmes: Programme[] = [
  { slug: 'sports-injury', name: 'Sports injury', short: 'Back to the activity you love, step by step.', sources: [src.sports, src.physio],
    forWho: ['Sprains and strains', 'Knee, ankle and shoulder injuries', 'Returning to sport after time off'],
    sessions: ['An assessment of how you move', 'Hands-on treatment where it helps', 'Strength and balance work, built up gradually'],
    path: [{ weeks: 'Weeks 1–2', focus: 'Settle pain and swelling' }, { weeks: 'Weeks 3–6', focus: 'Restore movement and strength' }, { weeks: 'Weeks 7+', focus: 'Sport-specific training' }],
    exerciseSlugs: ['calf-raises', 'step-up', 'leg-extension'] },
  { slug: 'after-surgery', name: 'After surgery', short: 'Rebuild movement after a joint operation.', sources: [src.knee, src.physio],
    forWho: ['Knee or hip replacement', 'Ligament or tendon repair', 'Anyone given exercises after an operation'],
    sessions: ['Early walking practice with aids', 'A home exercise plan', 'Checks on bending, strength and walking'],
    path: [{ weeks: 'Weeks 0–3', focus: 'Walking with aids, gentle bending' }, { weeks: 'Weeks 4–9', focus: 'Fewer aids, more strength' }, { weeks: 'Weeks 10–12+', focus: 'Stairs, work and everyday life' }],
    exerciseSlugs: ['sit-to-stand', 'ankle-stretch', 'step-up'] },
  { slug: 'back-and-neck', name: 'Back and neck pain', short: 'Keep moving and build a stronger back.', sources: [src.back, src.neck],
    forWho: ['Back pain that keeps coming back', 'Stiff or painful neck', 'Posture problems from desk work'],
    sessions: ['Understanding what eases your pain', 'Mobility and strength exercises', 'Advice on staying active day to day'],
    path: [{ weeks: 'Weeks 1–2', focus: 'Stay active, ease the pain' }, { weeks: 'Weeks 3–6', focus: 'Mobility and core strength' }, { weeks: 'Weeks 7+', focus: 'Habits that keep it away' }],
    exerciseSlugs: ['hip-marching', 'leg-extension', 'sit-to-stand'] },
  { slug: 'stroke-and-neuro', name: 'Stroke and neuro rehab', short: 'Goals that matter to you, one at a time.', sources: [src.stroke, src.rehab],
    forWho: ['Recovery after a stroke', 'Conditions such as MS or Parkinson’s', 'Balance and walking difficulties'],
    sessions: ['Goal setting with you and your family', 'Balance, walking and arm practice', 'Support adapting the home'],
    path: [{ weeks: 'Early weeks', focus: 'Safety, sitting and standing balance' }, { weeks: 'Following months', focus: 'Walking and everyday tasks' }, { weeks: 'Longer term', focus: 'Independence and confidence' }],
    exerciseSlugs: ['hip-marching', 'ankle-stretch', 'sit-to-stand'] },
]
export const programmeBySlug = Object.fromEntries(programmes.map((p) => [p.slug, p])) as Record<Programme['slug'], Programme>
