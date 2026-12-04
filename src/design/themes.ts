import type { ThemeColors } from './contrast.ts'

export type Theme = 'sage' | 'linen' | 'teal' | 'contrast' | 'forest-night' | 'midnight-teal' | 'contrast-dark'

export interface ThemeDef {
  name: string
  note: string
  dark: boolean
  /** multiplies animation durations */
  tempo: number
  colors: ThemeColors
}

// Research-based set (Dec 2026): warm off-whites, sage and muted greens, soft teal, strong dark text;
// no red as a main colour. Every pair measured (tools/contrast.ts, design/contrast.md).
export const themes: Record<Theme, ThemeDef> = {
  sage: { name: 'Sage', note: 'Warm linen and sage green', dark: false, tempo: 1.1, colors: {
    ground: '#F6F4EF', surface: '#FFFFFF', ink: '#17261F', inkMuted: '#53625A', accent: '#2D6A4F', onAccent: '#FFFFFF', line: '#E2E0D8', figure: '#17261F',
    field: '#DDEBE1', onField: '#17261F', bands: ['#8E7416', '#C4573D', '#2D7A52', '#2F6396', '#1D2A24'] } },
  linen: { name: 'Linen', note: 'Soft beige with coral and teal', dark: false, tempo: 1.1, colors: {
    ground: '#F3EEE6', surface: '#FFFDF9', ink: '#2A1E1A', inkMuted: '#665550', accent: '#1F6E6A', onAccent: '#FFFFFF', line: '#E4DBCF', figure: '#2A1E1A',
    field: '#F2D3C4', onField: '#2A1E1A', bands: ['#8C6A12', '#C0583F', '#2E7A50', '#2E6194', '#2A1E1A'] } },
  teal: { name: 'Soft teal', note: 'Cool, calm blue-green', dark: false, tempo: 1, colors: {
    ground: '#EFF5F6', surface: '#FFFFFF', ink: '#102A33', inkMuted: '#4C646C', accent: '#0F6E7E', onAccent: '#FFFFFF', line: '#D6E3E6', figure: '#102A33',
    field: '#CFE7EA', onField: '#102A33', bands: ['#8A700F', '#BC4F3A', '#26775A', '#2B5F9B', '#102A33'] } },
  contrast: { name: 'High contrast', note: 'Black on white, AAA', dark: false, tempo: 1, colors: {
    ground: '#FFFFFF', surface: '#FFFFFF', ink: '#000000', inkMuted: '#2B2B2B', accent: '#00296B', onAccent: '#FFFFFF', line: '#000000', figure: '#000000',
    bands: ['#6E5200', '#9E1B10', '#0B5E2A', '#0A3D91', '#000000'] } },
  'forest-night': { name: 'Forest night', note: 'Deep green, gentle at night', dark: true, tempo: 1.1, colors: {
    ground: '#0C1411', surface: '#141F1A', ink: '#E8F0EB', inkMuted: '#A6B8AE', accent: '#8FD1AE', onAccent: '#0C1F16', line: '#24332C', figure: '#E8F0EB',
    field: '#1C3A2D', onField: '#E8F0EB', bands: ['#E5C75A', '#F0907A', '#7FD3A0', '#8DB4EE', '#D3DED8'] } },
  'midnight-teal': { name: 'Midnight teal', note: 'Dark blue-green', dark: true, tempo: 1, colors: {
    ground: '#081519', surface: '#0F2027', ink: '#E5F2F4', inkMuted: '#9DB9BF', accent: '#6FD0DC', onAccent: '#062027', line: '#1B3640', figure: '#E5F2F4',
    field: '#123E48', onField: '#E5F2F4', bands: ['#E6C858', '#F2917C', '#78D3A6', '#8AB4F2', '#D0E2E6'] } },
  'contrast-dark': { name: 'High contrast dark', note: 'White on black, AAA', dark: true, tempo: 1, colors: {
    ground: '#000000', surface: '#000000', ink: '#FFFFFF', inkMuted: '#E0E0E0', accent: '#9CC3FF', onAccent: '#000000', line: '#FFFFFF', figure: '#FFFFFF',
    bands: ['#FFD84D', '#FF8A7A', '#7EE2A0', '#9CC3FF', '#FFFFFF'] } },
}

export const themeOrder = Object.keys(themes) as Theme[]
