import { describe, expect, it } from 'vitest'
import { chapterAt, resolveStory } from './resolve'

describe('resolveStory', () => {
  it('runs the chosen style when motion is full and the browser supports it', () => {
    expect(resolveStory('scroll', 'full', true)).toEqual({ render: 'scroll' })
    expect(resolveStory('css', 'full', true)).toEqual({ render: 'css' })
  })
  it('falls back to chapters when motion is reduced or off', () => {
    expect(resolveStory('scroll', 'reduced', true).render).toBe('chapters')
    expect(resolveStory('scroll', 'off', true).render).toBe('chapters')
    expect(resolveStory('css', 'off', true).render).toBe('chapters')
  })
  it('explains the fallback when the browser cannot do CSS scroll animations', () => {
    expect(resolveStory('css', 'full', false)).toEqual({ render: 'chapters', note: 'Your browser doesn’t support CSS scroll animations yet, so you’re seeing chapters.' })
  })
  it('explains the fallback when motion is turned down', () => {
    expect(resolveStory('scroll', 'off', true).note).toBe('Motion is off, so the story shows as still chapters.')
    expect(resolveStory('chapters', 'off', true).note).toBeUndefined()
  })
})

describe('chapterAt', () => {
  it('maps overall progress to a chapter and a local morph amount', () => {
    expect(chapterAt(0, 5)).toEqual({ index: 0, morph: 0 })
    expect(chapterAt(0.1, 5)).toEqual({ index: 0, morph: 0 }) // first half of a chapter holds
    expect(chapterAt(0.2 * 0.75, 5).morph).toBeCloseTo(0.5)
    expect(chapterAt(1, 5)).toEqual({ index: 4, morph: 0 }) // the last chapter holds
  })
})

describe('resolveStory on narrow screens', () => {
  it('uses chapters for the pinned scene on small screens, where the pin cannot fit the text', () => {
    expect(resolveStory('scroll', 'full', true, true)).toEqual({ render: 'chapters', note: 'On small screens the story shows as chapters, so no text is cut off.' })
  })
  it('keeps native CSS on small screens, since it does not pin', () => {
    expect(resolveStory('css', 'full', true, true)).toEqual({ render: 'css' })
  })
})
