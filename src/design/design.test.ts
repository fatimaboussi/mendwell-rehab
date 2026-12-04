import { describe, expect, it } from 'vitest'
import { checkTheme } from './contrast'
import { DEFAULT_DESIGN, effectiveMotion, parseDesign } from './store'
import { themes } from './themes'

describe('effectiveMotion', () => {
  it('auto follows the device', () => {
    expect(effectiveMotion('auto', true)).toBe('reduced')
    expect(effectiveMotion('auto', false)).toBe('full')
  })
  it('an explicit choice wins over the device', () => {
    expect(effectiveMotion('full', true)).toBe('full')
    expect(effectiveMotion('off', false)).toBe('off')
    expect(effectiveMotion('reduced', false)).toBe('reduced')
  })
})

describe('parseDesign', () => {
  it('returns defaults for nothing or garbage', () => {
    expect(parseDesign(null)).toEqual(DEFAULT_DESIGN)
    expect(parseDesign('{not json')).toEqual(DEFAULT_DESIGN)
  })
  it('keeps valid values and drops unknown ones', () => {
    expect(parseDesign(JSON.stringify({ theme: 'night', font: 'zzz', motion: 'off' })))
      .toEqual({ ...DEFAULT_DESIGN, theme: 'night', motion: 'off' })
  })
  it('defaults are calm, font a, standard size, auto motion, scroll story', () => {
    expect(DEFAULT_DESIGN).toEqual({ theme: 'calm', font: 'a', size: 'm', motion: 'auto', story: 'scroll' })
  })
})

describe('themes', () => {
  it('has ten themes, five of them dark', () => {
    expect(Object.keys(themes).sort()).toEqual(['calm', 'contrast', 'contrast-dark', 'deep-water', 'energetic', 'graphite', 'gym', 'heat-lamp', 'night', 'outdoor'])
    expect(Object.values(themes).filter((t) => t.dark)).toHaveLength(5)
  })
  it.each(Object.entries(themes))('%s passes WCAG contrast', (name, t) => {
    const failing = checkTheme(t.colors, name.startsWith('contrast') ? 7 : 4.5).filter((r) => !r.pass)
    expect(failing).toEqual([])
  })
})

import { readFileSync } from 'node:fs'
import { tokensCss } from './tokens'
describe('tokens.css', () => {
  it('is generated from themes.ts (run: npm run tokens)', () => {
    expect(readFileSync('src/styles/tokens.css', 'utf8')).toBe(tokensCss())
  })
})
