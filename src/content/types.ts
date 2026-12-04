import type { PoseKey } from '../figure/pose'

export interface Source { title: string; url: string; publisher: 'NHS' | 'MedlinePlus' }
export type ProgrammeSlug = 'sports-injury' | 'after-surgery' | 'back-and-neck' | 'stroke-and-neuro'

export interface Programme {
  slug: ProgrammeSlug; name: string; short: string; forWho: string[]
  sessions: string[]; path: { weeks: string; focus: string }[]
  exerciseSlugs: string[]; sources: Source[]
}
export interface Therapist { id: string; name: string; role: string; programmes: ProgrammeSlug[]; bio: string; fictional: true; initials: string }
export interface Exercise { slug: string; name: string; position: 'Sitting' | 'Standing'; helps: string; steps: string[]; reps: string; poses: PoseKey[]; source: Source }
export interface Room { id: string; name: string; summary: string; details: string[]; rect: { x: number; y: number; w: number; h: number } }
export interface Chapter { id: string; weeks: [number, number]; title: string; body: string; milestones: string[]; pose: PoseKey; kneeBend: number; progress: number; source: Source }
