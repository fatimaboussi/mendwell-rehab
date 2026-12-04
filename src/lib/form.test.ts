import { describe, expect, it } from 'vitest'
import { NOTE_MAX, emptyAssessment, validateAssessment, validateField } from './form'
import { filterTherapists } from './filter'
import { therapists } from '../content/therapists'

const ok = { ...emptyAssessment, name: 'Jo', email: 'jo@example.com', programme: 'after-surgery', time: 'morning' }

describe('validateAssessment', () => {
  it('passes a complete request', () => expect(validateAssessment(ok)).toEqual({}))
  it('asks for a name', () => expect(validateField('name', '  ')).toBe('Enter your name'))
  it('trims an email before checking it', () => expect(validateField('email', ' jo@example.com ')).toBeUndefined())
  it('explains how to fix a bad email', () => expect(validateField('email', 'jo@')).toBe('Enter an email like name@example.com'))
  it('asks to choose a programme and a time', () => {
    expect(validateField('programme', '')).toBe('Choose a programme, or “Not sure yet”')
    expect(validateField('time', '')).toBe('Choose a time that suits you')
  })
  it('keeps the note under the limit and allows it empty', () => {
    expect(NOTE_MAX).toBe(1000)
    expect(validateField('note', '')).toBeUndefined()
    expect(validateField('note', 'x'.repeat(1001))).toBe('Keep the note under 1,000 characters')
  })
  it('reports every problem at once, in field order', () => {
    expect(Object.keys(validateAssessment(emptyAssessment))).toEqual(['name', 'email', 'programme', 'time'])
  })
})

describe('filterTherapists', () => {
  it('returns everyone for all', () => expect(filterTherapists(therapists, 'all')).toHaveLength(6))
  it('returns only people in that programme', () => {
    const r = filterTherapists(therapists, 'stroke-and-neuro')
    expect(r.map((t) => t.id)).toEqual(['leila', 'jun'])
  })
})
