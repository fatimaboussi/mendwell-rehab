import type { ThemeColors } from './contrast.ts'

export type Theme = 'calm' | 'energetic' | 'contrast' | 'night' | 'outdoor' | 'gym'

export interface ThemeDef {
  name: string
  note: string
  dark: boolean
  /** multiplies animation durations: calm breathes, energetic snaps */
  tempo: number
  colors: ThemeColors
}

// Values measured in design/contrast.md (tools/contrast.ts). Order = order in the Design panel.
export const themes: Record<Theme, ThemeDef> = {
  calm: { name: 'Calm', note: 'Hydrotherapy pool', dark: false, tempo: 1.15, colors: {
    ground: '#EDF3F3', surface: '#FFFFFF', ink: '#13242A', inkMuted: '#4A5F66', accent: '#1D5C70', onAccent: '#FFFFFF', line: '#CFDCDE', figure: '#13242A',
    bands: ['#9A7A12', '#B4412F', '#2F7A4A', '#2C5FA0', '#1F2328'] } },
  energetic: { name: 'Energetic', note: 'Kinesiology tape', dark: false, tempo: 0.8, colors: {
    ground: '#FBF6F4', surface: '#FFFFFF', ink: '#1C1214', inkMuted: '#5E4A4E', accent: '#B0124C', onAccent: '#FFFFFF', line: '#EBD9DC', figure: '#1C1214',
    field: '#B0124C', onField: '#FFFFFF', bands: ['#8F6E00', '#C0392B', '#1F7A45', '#1F55B0', '#141414'] } },
  outdoor: { name: 'Outdoor walk', note: 'Leaf and moss greens', dark: false, tempo: 1, colors: {
    ground: '#EEF2EA', surface: '#FFFFFF', ink: '#172219', inkMuted: '#4B5A4D', accent: '#2E5E3A', onAccent: '#FFFFFF', line: '#D3DDCF', figure: '#172219',
    bands: ['#8A6D0C', '#B03A2C', '#2E7A45', '#2A5C9C', '#1D211E'] } },
  gym: { name: 'Gym floor', note: 'Graphite and safety yellow', dark: false, tempo: 0.85, colors: {
    ground: '#F1F1EE', surface: '#FFFFFF', ink: '#16181B', inkMuted: '#4F545A', accent: '#23282D', onAccent: '#FFFFFF', line: '#D9DAD6', figure: '#16181B',
    field: '#F2C230', onField: '#16181B', bands: ['#8C6C00', '#B5382B', '#2C7543', '#2759A1', '#16181B'] } },
  contrast: { name: 'High contrast', note: 'Black on white, AAA', dark: false, tempo: 1, colors: {
    ground: '#FFFFFF', surface: '#FFFFFF', ink: '#000000', inkMuted: '#2B2B2B', accent: '#00296B', onAccent: '#FFFFFF', line: '#000000', figure: '#000000',
    bands: ['#6E5200', '#9E1B10', '#0B5E2A', '#0A3D91', '#000000'] } },
  night: { name: 'Night', note: 'The pool after dark', dark: true, tempo: 1.15, colors: {
    ground: '#0E1519', surface: '#162026', ink: '#EAF1F2', inkMuted: '#A3B4B8', accent: '#7CC6D6', onAccent: '#0B2229', line: '#2A3A41', figure: '#EAF1F2',
    bands: ['#E6C449', '#F07C6C', '#6FCB8B', '#7FA8F0', '#C9D2D6'] } },
}

export const themeOrder = Object.keys(themes) as Theme[]
