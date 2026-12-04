// WCAG 2.x contrast. Used by Task 1 (preview table) and Task 2 (theme tests).
export interface ThemeColors {
  ground: string; surface: string; ink: string; inkMuted: string
  accent: string; onAccent: string; line: string; figure: string
  /** resistance-band progression: yellow, red, green, blue, black (graphics) */
  bands: [string, string, string, string, string]
  /** optional committed colour field (hero panels) and the text that sits on it */
  field?: string; onField?: string
}

const lin = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)
export function luminance(hex: string): number {
  const h = hex.replace('#', '')
  const [r, g, b] = [0, 2, 4].map((i) => lin(parseInt(h.slice(i, i + 2), 16) / 255))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
export function ratio(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

export function checkTheme(t: ThemeColors, textMin = 4.5): { pair: string; ratio: number; pass: boolean }[] {
  const rows: [string, string, string, number][] = [
    ['ink / ground', t.ink, t.ground, textMin], ['ink / surface', t.ink, t.surface, textMin],
    ['muted / ground', t.inkMuted, t.ground, textMin], ['muted / surface', t.inkMuted, t.surface, textMin],
    ['accent / surface', t.accent, t.surface, textMin], ['on-accent / accent', t.onAccent, t.accent, textMin],
    ['figure / ground', t.figure, t.ground, 3], ['figure / surface', t.figure, t.surface, 3],
    ...(t.field && t.onField ? [['on-field / field', t.onField, t.field, textMin] as [string, string, string, number]] : []),
    ...t.bands.map((b, i) => [`band ${i + 1} / surface`, b, t.surface, 3] as [string, string, string, number]),
  ]
  return rows.map(([pair, a, b, min]) => { const r = ratio(a, b); return { pair, ratio: Math.round(r * 100) / 100, pass: r >= min } })
}
