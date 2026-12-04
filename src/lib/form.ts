export const NOTE_MAX = 1000
export interface Assessment { name: string; email: string; programme: string; time: string; note: string }
export type AssessmentErrors = Partial<Record<keyof Assessment, string>>
export const emptyAssessment: Assessment = { name: '', email: '', programme: '', time: '', note: '' }

const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateField(field: keyof Assessment, raw: string): string | undefined {
  const v = raw.trim()
  switch (field) {
    case 'name': return v ? undefined : 'Enter your name'
    case 'email': return email.test(v) ? undefined : 'Enter an email like name@example.com'
    case 'programme': return v ? undefined : 'Choose a programme, or “Not sure yet”'
    case 'time': return v ? undefined : 'Choose a time that suits you'
    case 'note': return raw.length > NOTE_MAX ? 'Keep the note under 1,000 characters' : undefined
  }
}

export function validateAssessment(a: Assessment): AssessmentErrors {
  const out: AssessmentErrors = {}
  for (const k of Object.keys(emptyAssessment) as (keyof Assessment)[]) {
    const e = validateField(k, a[k])
    if (e) out[k] = e
  }
  return out
}
