import { describe, expect, it } from 'vitest'
import { lerpPose, poses, skeleton } from './pose'

describe('lerpPose', () => {
  const a = poses.crutches, b = poses['stairs-b']
  it('t=0 gives the start pose and t=1 the end pose', () => {
    expect(lerpPose(a, b, 0)).toEqual(a)
    expect(lerpPose(a, b, 1)).toEqual(b)
  })
  it('clamps t outside 0..1', () => {
    expect(lerpPose(a, b, 2)).toEqual(b)
    expect(lerpPose(a, b, -1)).toEqual(a)
  })
  it('averages angles at t=0.5 and switches props at the halfway point', () => {
    const m = lerpPose(a, b, 0.5)
    expect(m.kneeA).toBeCloseTo((a.kneeA + b.kneeA) / 2)
    expect(m.crutch).toBe(b.crutch)
    expect(lerpPose(a, b, 0.49).crutch).toBe(a.crutch)
  })
})

describe('skeleton', () => {
  it('a standing pose keeps both feet on the floor line', () => {
    const s = skeleton(poses.stand)
    expect(s.footA.y).toBeCloseTo(s.floorY, 0)
    expect(s.footB.y).toBeCloseTo(s.floorY, 0)
  })
  it('every pose key used by content exists', () => {
    for (const k of ['crutches', 'stand', 'walk-a', 'walk-b', 'stairs-a', 'stairs-b', 'sit', 'sit-march', 'sit-leg-out', 'sit-toes-back', 'sit-lean', 'calf-up', 'leg-back', 'step-up'] as const)
      expect(poses[k], k).toBeDefined()
  })
})
