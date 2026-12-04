import { forwardRef } from 'react'
import { L, VIEW, skeleton, type Pose } from './pose'

interface Props {
  pose: Pose
  /** show the knee-bend arc on the near leg, labelled with this many degrees */
  kneeArc?: number
  className?: string
  title?: string
}

const pts = (...p: { x: number; y: number }[]) => p.map((q) => `${q.x.toFixed(1)},${q.y.toFixed(1)}`).join(' ')

/** One-weight line drawing. Near limbs solid, far limbs lighter. */
export const Figure = forwardRef<SVGSVGElement, Props>(function Figure({ pose, kneeArc, className, title }, ref) {
  const s = skeleton(pose)
  const seatTop = VIEW.seatY + 7
  const stepTop = Math.min(s.B.ankle.y, s.B.toe.y)
  const arc = kneeArc !== undefined ? arcPath(s.A.knee, pose.hipA, pose.hipA - pose.kneeA, 22) : null
  return (
    <svg ref={ref} viewBox={`0 0 ${VIEW.w} ${VIEW.h}`} className={className} role={title ? 'img' : undefined} aria-hidden={title ? undefined : true}
      fill="none" stroke="var(--figure-stroke)" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
      {title && <title>{title}</title>}
      <line x1="8" x2={VIEW.w - 8} y1={VIEW.floorY + 3} y2={VIEW.floorY + 3} strokeWidth="2" opacity="0.25" />
      <g opacity={pose.chair} strokeWidth="3.5" stroke="var(--ink-muted)">
        <polyline points={pts({ x: VIEW.hipX - 34, y: seatTop - 62 }, { x: VIEW.hipX - 30, y: seatTop }, { x: VIEW.hipX + 22, y: seatTop })} />
        <polyline points={pts({ x: VIEW.hipX - 30, y: seatTop }, { x: VIEW.hipX - 30, y: VIEW.floorY })} />
        <polyline points={pts({ x: VIEW.hipX + 18, y: seatTop }, { x: VIEW.hipX + 18, y: VIEW.floorY })} />
      </g>
      <g opacity={pose.rail} strokeWidth="3.5" stroke="var(--ink-muted)">
        <line x1={VIEW.hipX + 74} y1={VIEW.floorY} x2={VIEW.hipX + 74} y2={VIEW.floorY - 150} />
        <line x1={VIEW.hipX + 50} y1={VIEW.floorY - 150} x2={VIEW.hipX + 96} y2={VIEW.floorY - 150} />
      </g>
      <rect opacity={pose.step} x={s.B.ankle.x - 16} y={stepTop + 3} width={L.foot + 40} height={Math.max(0, VIEW.floorY - stepTop)} rx="3" strokeWidth="3.5" stroke="var(--ink-muted)" />
      <g opacity="0.42" className="d3">
        <polyline pathLength={1} points={pts(s.hip, s.B.knee, s.B.ankle, s.B.toe)} />
        <polyline pathLength={1} points={pts(s.shoulder, s.elbowB, s.handB)} />
      </g>
      <polyline pathLength={1} className="d1" points={pts(s.hip, s.shoulder)} />
      <circle pathLength={1} className="d0" cx={s.head.x} cy={s.head.y} r={L.head} />
      <polyline pathLength={1} className="d2" points={pts(s.hip, s.A.knee, s.A.ankle, s.A.toe)} />
      <polyline pathLength={1} className="d2" points={pts(s.shoulder, s.elbowA, s.handA)} />
      {pose.crutch && <line x1={s.handA.x} y1={s.handA.y - 18} x2={s.handA.x + 10} y2={VIEW.floorY} strokeWidth="3.5" stroke="var(--ink-muted)" />}
      {arc && (
        <g className="knee-arc">
          <path d={arc} stroke="var(--figure-arc)" strokeWidth="4" pathLength={1} strokeDasharray="1" />
          <text x={s.A.knee.x + 26} y={s.A.knee.y - 4} fill="var(--ink)" stroke="none" fontSize="14" fontWeight="600" className="tabular">{Math.round(kneeArc!)}°</text>
        </g>
      )}
    </svg>
  )
})

function arcPath(c: { x: number; y: number }, fromDeg: number, toDeg: number, r: number) {
  const p = (d: number) => ({ x: c.x + Math.sin((d * Math.PI) / 180) * r, y: c.y + Math.cos((d * Math.PI) / 180) * r })
  const a = p(fromDeg), b = p(toDeg)
  const large = Math.abs(fromDeg - toDeg) > 180 ? 1 : 0
  const sweep = toDeg < fromDeg ? 1 : 0
  return `M${a.x.toFixed(1)} ${a.y.toFixed(1)} A${r} ${r} 0 ${large} ${sweep} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`
}
