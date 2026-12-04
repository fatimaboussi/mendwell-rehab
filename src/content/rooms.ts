import type { Room } from './types'
// Floor plan in a 1000 × 600 SVG coordinate space.
export const rooms: Room[] = [
  { id: 'reception', name: 'Reception', rect: { x: 40, y: 380, w: 260, h: 180 }, summary: 'Step-free entrance with seating and a hearing loop.', details: ['Automatic doors', 'Wheelchairs to borrow', 'Quiet waiting area'] },
  { id: 'gym', name: 'Rehab gym', rect: { x: 40, y: 40, w: 520, h: 300 }, summary: 'Space for strength, balance and walking practice.', details: ['Parallel bars and practice stairs', 'Resistance bands from yellow to black', 'Treadmill with handrails'] },
  { id: 'pool', name: 'Hydrotherapy pool', rect: { x: 600, y: 40, w: 360, h: 300 }, summary: 'A warm pool where water supports your weight while you move.', details: ['Water kept warm', 'Hoist and steps for getting in', 'Private changing rooms'] },
  { id: 'treatment', name: 'Treatment rooms', rect: { x: 340, y: 380, w: 300, h: 180 }, summary: 'Private rooms for assessments and one-to-one sessions.', details: ['Height-adjustable couches', 'Space for a family member', 'Natural light'] },
  { id: 'gait', name: 'Walking lab', rect: { x: 680, y: 380, w: 280, h: 180 }, summary: 'A long walkway where therapists watch how you walk.', details: ['Handrails along both sides', 'Video playback with your therapist', 'Practice ramp and kerb'] },
]
