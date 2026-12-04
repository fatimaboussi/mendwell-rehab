import type { Therapist } from './types'
// break-ui worst cases (dev only). Realistic: long hyphenated names, a one-letter-ish name, long roles, many programmes.
export const worstTherapists: Therapist[] = [
  { id: 'w1', name: 'Aleksandra Wiśniewska-Kowalczyk', initials: 'AW', role: 'Senior Neurological Rehabilitation Physiotherapist', programmes: ['sports-injury', 'after-surgery', 'back-and-neck', 'stroke-and-neuro'], fictional: true, bio: 'Leads the neurological team and runs the balance clinic, the hydrotherapy sessions for people with MS, and the return-to-work group for people recovering from long-term back pain.' },
  { id: 'w2', name: 'Jo', initials: 'J', role: 'Physio', programmes: ['back-and-neck'], fictional: true, bio: 'Back care.' },
  { id: 'w3', name: 'Christopher Alexander Montgomery III', initials: 'CM', role: 'Occupational therapist', programmes: ['stroke-and-neuro', 'after-surgery'], fictional: true, bio: 'Home adaptations.' },
  { id: 'w4', name: 'Đặng Thị Ngọc Hân', initials: 'ĐH', role: 'Hydrotherapist', programmes: ['after-surgery'], fictional: true, bio: 'Pool sessions after joint surgery.' },
]
