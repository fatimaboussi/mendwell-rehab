// Side-view line figure, facing right. Angles in degrees.
// hip/shoulder: limb angle from straight down, + = forward. knee: + = shin folds back.
// elbow: + = forearm folds forward/up. ankle: + = toes up. trunk: + = lean forward.
// A = near side (drawn solid), B = far side (drawn lighter).
export type PoseKey =
  | 'crutches' | 'stand' | 'stand-chair' | 'walk-a' | 'walk-b' | 'stairs-a' | 'stairs-b'
  | 'sit' | 'sit-march' | 'sit-leg-out' | 'sit-toes-back' | 'sit-lean'
  | 'calf-up' | 'leg-back' | 'step-up'

export interface Pose {
  trunk: number
  hipA: number; kneeA: number; ankleA: number
  hipB: number; kneeB: number; ankleB: number
  shoulderA: number; elbowA: number; shoulderB: number; elbowB: number
  /** 1 = hips resting on the chair seat, 0 = standing on the feet */
  seat: number
  /** 0–1 visibility of the chair and the step */
  chair: number; step: number
  /** px the body rises (calf raise) */
  lift: number
  /** px the hips move forward (rising from a chair) */
  forward: number
  /** 0–1 visibility of a support rail in front (standing exercises) */
  rail: number
  crutch: boolean
}

const S: Pose = { trunk: 0, hipA: 0, kneeA: 0, ankleA: 0, hipB: 0, kneeB: 0, ankleB: 0, shoulderA: 6, elbowA: 12, shoulderB: -6, elbowB: 12, seat: 0, chair: 0, step: 0, lift: 0, forward: 0, rail: 0, crutch: false }
const SIT: Pose = { ...S, hipA: 90, kneeA: 90, hipB: 88, kneeB: 88, shoulderA: 14, elbowA: 62, shoulderB: 10, elbowB: 58, seat: 1, chair: 1 }

export const poses: Record<PoseKey, Pose> = {
  stand: S,
  'stand-chair': { ...S, chair: 1, forward: 34 },
  crutches: { ...S, trunk: 8, hipA: 12, kneeA: 26, hipB: -4, kneeB: 6, shoulderA: 26, elbowA: 22, shoulderB: 22, elbowB: 22, crutch: true },
  'walk-a': { ...S, trunk: 3, hipA: 24, kneeA: 6, ankleA: 12, hipB: -16, kneeB: 20, ankleB: -14, shoulderA: -20, elbowA: 22, shoulderB: 20, elbowB: 22 },
  'walk-b': { ...S, trunk: 3, hipA: -16, kneeA: 20, ankleA: -14, hipB: 24, kneeB: 6, ankleB: 12, shoulderA: 20, elbowA: 22, shoulderB: -20, elbowB: 22 },
  'stairs-a': { ...S, trunk: 10, hipA: -4, kneeA: 2, hipB: 58, kneeB: 74, shoulderA: 14, elbowA: 30, shoulderB: -10, elbowB: 20, step: 1 },
  'stairs-b': { ...S, trunk: 6, hipA: -22, kneeA: 42, ankleA: -22, hipB: 26, kneeB: 28, shoulderA: -12, elbowA: 24, shoulderB: 16, elbowB: 24, step: 1, lift: 0 },
  'step-up': { ...S, trunk: 12, hipA: -6, kneeA: 4, hipB: 60, kneeB: 78, shoulderA: 20, elbowA: 30, shoulderB: -8, elbowB: 18, step: 1 },
  sit: SIT,
  'sit-march': { ...SIT, hipA: 118, kneeA: 104 },
  'sit-leg-out': { ...SIT, hipA: 92, kneeA: 6, ankleA: -28 },
  'sit-toes-back': { ...SIT, hipA: 92, kneeA: 6, ankleA: 26 },
  'sit-lean': { ...SIT, trunk: 38, seat: 0.55, hipA: 76, kneeA: 74, hipB: 74, kneeB: 72, shoulderA: 30, elbowA: 40, shoulderB: 26, elbowB: 38, forward: 16 },
  'calf-up': { ...S, ankleA: -38, ankleB: -38, lift: 12, shoulderA: 42, elbowA: 34, shoulderB: 38, elbowB: 34, rail: 1 },
  'leg-back': { ...S, trunk: 8, hipA: -28, kneeA: 0, ankleA: -10, shoulderA: 44, elbowA: 30, shoulderB: 40, elbowB: 30, rail: 1 },
}

const num = ['trunk', 'hipA', 'kneeA', 'ankleA', 'hipB', 'kneeB', 'ankleB', 'shoulderA', 'elbowA', 'shoulderB', 'elbowB', 'seat', 'chair', 'step', 'lift', 'forward', 'rail'] as const

export function lerpPose(a: Pose, b: Pose, t: number): Pose {
  const k = Math.min(1, Math.max(0, t))
  if (k === 0) return a
  if (k === 1) return b
  const out = { ...a, crutch: k >= 0.5 ? b.crutch : a.crutch }
  for (const key of num) out[key] = a[key] + (b[key] - a[key]) * k
  return out
}

// ---- geometry ----
export const L = { thigh: 52, shin: 50, foot: 16, trunk: 66, neck: 8, head: 13, upper: 38, fore: 36 }
export const VIEW = { w: 220, h: 270, floorY: 250, seatY: 164, hipX: 96 }
type Pt = { x: number; y: number }
const rad = (d: number) => (d * Math.PI) / 180
const down = (p: Pt, deg: number, len: number): Pt => ({ x: p.x + Math.sin(rad(deg)) * len, y: p.y + Math.cos(rad(deg)) * len })

function leg(hip: Pt, h: number, k: number, a: number) {
  const knee = down(hip, h, L.thigh)
  const shinDeg = h - k
  const ankle = down(knee, shinDeg, L.shin)
  const toe = down(ankle, shinDeg + 90 + a, L.foot)
  return { knee, ankle, toe }
}

export function skeleton(p: Pose) {
  const origin = { x: VIEW.hipX, y: 0 }
  const a0 = leg(origin, p.hipA, p.kneeA, p.ankleA)
  const b0 = leg(origin, p.hipB, p.kneeB, p.ankleB)
  const lowest = Math.max(a0.ankle.y, a0.toe.y, b0.ankle.y, b0.toe.y)
  const standingY = VIEW.floorY - lowest - p.lift
  const hip = { x: VIEW.hipX + p.forward, y: standingY + (VIEW.seatY - standingY) * p.seat }
  const A = leg(hip, p.hipA, p.kneeA, p.ankleA)
  const B = leg(hip, p.hipB, p.kneeB, p.ankleB)
  const shoulder = { x: hip.x + Math.sin(rad(p.trunk)) * L.trunk, y: hip.y - Math.cos(rad(p.trunk)) * L.trunk }
  const head = { x: shoulder.x + Math.sin(rad(p.trunk)) * (L.neck + L.head), y: shoulder.y - Math.cos(rad(p.trunk)) * (L.neck + L.head) }
  const elbowA = down(shoulder, p.shoulderA, L.upper), handA = down(elbowA, p.shoulderA + p.elbowA, L.fore)
  const elbowB = down(shoulder, p.shoulderB, L.upper), handB = down(elbowB, p.shoulderB + p.elbowB, L.fore)
  return { hip, shoulder, head, A, B, elbowA, handA, elbowB, handB, footA: A.ankle, footB: B.ankle, floorY: VIEW.floorY }
}
