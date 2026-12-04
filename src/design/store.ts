import { useCallback, useEffect, useState, useSyncExternalStore } from 'react'
import { themes, type Theme } from './themes'

export type Font = 'a' | 'b'
export type Size = 'm' | 'l'
export type Motion = 'auto' | 'full' | 'reduced' | 'off'
export type StoryStyle = 'scroll' | 'css' | 'chapters'
export interface Design { theme: Theme; font: Font; size: Size; motion: Motion; story: StoryStyle }

export const DEFAULT_DESIGN: Design = { theme: 'calm', font: 'a', size: 'm', motion: 'auto', story: 'scroll' }
export const STORAGE_KEY = 'mendwell-design'

const allowed: { [K in keyof Design]: readonly Design[K][] } = {
  theme: Object.keys(themes) as Theme[],
  font: ['a', 'b'],
  size: ['m', 'l'],
  motion: ['auto', 'full', 'reduced', 'off'],
  story: ['scroll', 'css', 'chapters'],
}

export function parseDesign(raw: string | null): Design {
  let data: Record<string, unknown> = {}
  try { data = raw ? (JSON.parse(raw) as Record<string, unknown>) : {} } catch { /* fall back to defaults */ }
  const out = { ...DEFAULT_DESIGN }
  for (const key of Object.keys(allowed) as (keyof Design)[]) {
    const v = data[key]
    if ((allowed[key] as readonly unknown[]).includes(v)) (out as Record<string, unknown>)[key] = v
  }
  return out
}

/** The user's explicit choice wins; 'auto' follows the device. */
export function effectiveMotion(m: Motion, prefersReduced: boolean): Exclude<Motion, 'auto'> {
  if (m === 'auto') return prefersReduced ? 'reduced' : 'full'
  return m
}

// One shared store so every component sees the same design (switcher, story, figures).
let current: Design = typeof localStorage === 'undefined' ? DEFAULT_DESIGN : parseDesign(localStorage.getItem(STORAGE_KEY))
const listeners = new Set<() => void>()
function set(next: Design) {
  current = next
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(next)) } catch { /* private mode: still applies this visit */ }
  apply(next)
  listeners.forEach((l) => l())
}
export function apply(d: Design) {
  const root = document.documentElement
  root.dataset.theme = d.theme
  root.dataset.font = d.font
  root.dataset.size = d.size
  root.dataset.motion = d.motion
  root.style.colorScheme = themes[d.theme].dark ? 'dark' : 'light'
}

export function useDesign() {
  const design = useSyncExternalStore((cb) => { listeners.add(cb); return () => listeners.delete(cb) }, () => current)
  const update = useCallback((patch: Partial<Design>) => set({ ...current, ...patch }), [])
  const reset = useCallback(() => { try { localStorage.removeItem(STORAGE_KEY) } catch { /* ignore */ } ; set(DEFAULT_DESIGN) }, [])
  return { design, update, reset }
}

const query = '(prefers-reduced-motion: reduce)'
export function usePrefersReduced() {
  const [v, setV] = useState(() => typeof matchMedia !== 'undefined' && matchMedia(query).matches)
  useEffect(() => {
    const mq = matchMedia(query)
    const on = () => setV(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return v
}

/** The motion level components should obey, plus the theme's tempo. */
export function useMotion() {
  const { design } = useDesign()
  const level = effectiveMotion(design.motion, usePrefersReduced())
  return { level, tempo: themes[design.theme].tempo }
}
