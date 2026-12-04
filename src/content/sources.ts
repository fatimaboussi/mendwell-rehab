import type { Source } from './types'
const nhs = (title: string, path: string): Source => ({ title, url: `https://www.nhs.uk/${path}`, publisher: 'NHS' })
// Pages opened and read on 2026-12-04.
export const src = {
  physio: nhs('Physiotherapy', 'tests-and-treatments/physiotherapy/'),
  knee: nhs('Recovering from a knee replacement', 'tests-and-treatments/knee-replacement/recovery/'),
  back: nhs('Back pain', 'conditions/back-pain/'),
  neck: nhs('Neck pain', 'symptoms/neck-pain-and-stiff-neck/'),
  stroke: nhs('Recovering from a stroke', 'conditions/stroke/recovery/'),
  sitting: nhs('Sitting exercises', 'live-well/exercise/sitting-exercises/'),
  strength: nhs('Strength exercises', 'live-well/exercise/strength-exercises/'),
  balance: nhs('Balance exercises', 'live-well/exercise/balance-exercises/'),
  sports: { title: 'Sports Injuries', url: 'https://medlineplus.gov/sportsinjuries.html', publisher: 'MedlinePlus' } as Source,
  rehab: { title: 'Rehabilitation', url: 'https://medlineplus.gov/rehabilitation.html', publisher: 'MedlinePlus' } as Source,
}
