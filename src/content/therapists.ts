import type { Therapist } from './types'
// Fictional people. No real names, photos or credentials.
export const therapists: Therapist[] = [
  { id: 'amara', name: 'Amara Osei', initials: 'AO', role: 'Physiotherapist', programmes: ['sports-injury', 'after-surgery'], fictional: true, bio: 'Works with runners and footballers getting back on their feet.' },
  { id: 'tomasz', name: 'Tomasz Nowak', initials: 'TN', role: 'Physiotherapist', programmes: ['after-surgery'], fictional: true, bio: 'Leads the knee and hip replacement classes.' },
  { id: 'leila', name: 'Leila Haddad', initials: 'LH', role: 'Neuro physiotherapist', programmes: ['stroke-and-neuro'], fictional: true, bio: 'Helps people rebuild balance and walking after a stroke.' },
  { id: 'jun', name: 'Jun Park', initials: 'JP', role: 'Occupational therapist', programmes: ['stroke-and-neuro', 'after-surgery'], fictional: true, bio: 'Makes everyday tasks at home easier again.' },
  { id: 'sofia', name: 'Sofia Lindqvist', initials: 'SL', role: 'Physiotherapist', programmes: ['back-and-neck'], fictional: true, bio: 'Runs the back care and desk-posture groups.' },
  { id: 'malik', name: 'Malik Rahman', initials: 'MR', role: 'Sports rehabilitator', programmes: ['sports-injury', 'back-and-neck'], fictional: true, bio: 'Designs return-to-sport strength plans.' },
]
