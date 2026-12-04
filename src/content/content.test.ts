import { describe, expect, it } from 'vitest'
import { chapters } from './journey'
import { exercises } from './exercises'
import { programmes } from './programmes'
import { rooms } from './rooms'
import { therapists } from './therapists'

const trusted = (url: string) => /^https:\/\/(www\.nhs\.uk|medlineplus\.gov)\//.test(url)

describe('content', () => {
  it('has the counts the spec asks for', () => {
    expect([programmes.length, therapists.length, exercises.length, rooms.length, chapters.length]).toEqual([4, 6, 6, 5, 5])
  })
  it('journey chapters cover weeks 0 to 12 with no gaps', () => {
    expect(chapters[0].weeks[0]).toBe(0)
    expect(chapters.at(-1)!.weeks[1]).toBe(12)
    chapters.slice(1).forEach((c, i) => expect(c.weeks[0]).toBe(chapters[i].weeks[1] + 1))
  })
  it('every programme, exercise and chapter cites NHS or MedlinePlus', () => {
    for (const p of programmes) expect(p.sources.length && p.sources.every((s) => trusted(s.url)), p.slug).toBe(true)
    for (const e of exercises) expect(trusted(e.source.url), e.slug).toBe(true)
    for (const c of chapters) expect(trusted(c.source.url), c.id).toBe(true)
  })
  it('programme exercise links and therapist programmes resolve', () => {
    const ex = new Set(exercises.map((e) => e.slug)); const pr = new Set(programmes.map((p) => p.slug))
    for (const p of programmes) p.exerciseSlugs.forEach((s) => expect(ex.has(s), `${p.slug}→${s}`).toBe(true))
    for (const t of therapists) { expect(t.fictional).toBe(true); t.programmes.forEach((s) => expect(pr.has(s), `${t.id}→${s}`).toBe(true)) }
  })
  it('slugs and ids are unique', () => {
    for (const list of [programmes.map((p) => p.slug), exercises.map((e) => e.slug), rooms.map((r) => r.id), therapists.map((t) => t.id)])
      expect(new Set(list).size).toBe(list.length)
  })
})
