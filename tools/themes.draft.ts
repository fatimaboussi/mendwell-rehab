import type { ThemeColors } from './contrast.ts'
export const draft: Record<string, ThemeColors> = {
  // Calm: hydrotherapy pool: pale water ground, deep pool-blue accent
  calm: { ground: '#EDF3F3', surface: '#FFFFFF', ink: '#13242A', inkMuted: '#4A5F66', accent: '#1D5C70', onAccent: '#FFFFFF', line: '#CFDCDE', figure: '#13242A',
    bands: ['#9A7A12', '#B4412F', '#2F7A4A', '#2C5FA0', '#1F2328'] },
  // Energetic: kinesiology tape: committed tape-magenta fields, bold ink
  energetic: { ground: '#FBF6F4', surface: '#FFFFFF', ink: '#1C1214', inkMuted: '#5E4A4E', accent: '#B0124C', onAccent: '#FFFFFF', line: '#EBD9DC', figure: '#1C1214',
    bands: ['#8F6E00', '#C0392B', '#1F7A45', '#1F55B0', '#141414'] },
  // High contrast: AAA text
  contrast: { ground: '#FFFFFF', surface: '#FFFFFF', ink: '#000000', inkMuted: '#2B2B2B', accent: '#00296B', onAccent: '#FFFFFF', line: '#000000', figure: '#000000',
    bands: ['#6E5200', '#9E1B10', '#0B5E2A', '#0A3D91', '#000000'] },
  // Night: pool at night, underwater lights
  night: { ground: '#0E1519', surface: '#162026', ink: '#EAF1F2', inkMuted: '#A3B4B8', accent: '#7CC6D6', onAccent: '#0B2229', line: '#2A3A41', figure: '#EAF1F2',
    bands: ['#E6C449', '#F07C6C', '#6FCB8B', '#7FA8F0', '#C9D2D6'] },
}
