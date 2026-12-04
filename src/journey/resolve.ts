import type { Motion, StoryStyle } from '../design/store'

export function resolveStory(style: StoryStyle, motion: Exclude<Motion, 'auto'>, supportsCss: boolean, narrow = false): { render: StoryStyle; note?: string } {
  if (style !== 'chapters' && motion !== 'full') {
    return { render: 'chapters', note: motion === 'off' ? 'Motion is off, so the story shows as still chapters.' : 'Motion is reduced, so the story shows as chapters.' }
  }
  if (style === 'scroll' && narrow) return { render: 'chapters', note: 'On small screens the story shows as chapters, so no text is cut off.' }
  if (style === 'css' && !supportsCss) return { render: 'chapters', note: 'Your browser doesn’t support CSS scroll animations yet, so you’re seeing chapters.' }
  return { render: style }
}

/** Overall progress (0–1) → chapter index and how far to morph toward the next pose.
 *  Each chapter holds its pose for the first half, then morphs during the second half. */
export function chapterAt(p: number, count: number): { index: number; morph: number } {
  const x = Math.min(0.99999, Math.max(0, p)) * count
  const index = Math.min(count - 1, Math.floor(x))
  if (index === count - 1) return { index, morph: 0 }
  const local = x - index
  return { index, morph: local < 0.5 ? 0 : (local - 0.5) / 0.5 }
}

export const supportsScrollTimeline = () => typeof CSS !== 'undefined' && CSS.supports('animation-timeline: view()')
