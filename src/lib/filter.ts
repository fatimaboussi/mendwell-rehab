import type { ProgrammeSlug, Therapist } from '../content/types'
export function filterTherapists(list: Therapist[], programme: ProgrammeSlug | 'all'): Therapist[] {
  return programme === 'all' ? list : list.filter((t) => t.programmes.includes(programme))
}
