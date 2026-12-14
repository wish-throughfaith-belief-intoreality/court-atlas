import { useMemo, useRef, useState } from 'react'
import {
  anchored, frameAt, giveBall, hit, last, movePlayer, posOf, toward, uid,
  type Action, type Frame, type Kind, type Play, type Pt,
} from './model'
import { arrowHead, inkD, isLoop, length, passArrow, passPoint, pointAt, polyD, screenBar, simplify, smooth, toSvg, trim, zigzagD, zoneD } from './geometry'

export type Tool = 'move' | Kind | 'pen' | 'erase'

/** Playback position inside step k: u runs 0 to 1. */
export interface Anim { k: number; u: number }

const TOK = 3.3 // token radius, in court units
const ease = (t: number) => t * t * (3 - 2 * t)

/** Where everyone is at fraction u of step k (lines walked, the pass in flight late in the step). */
export function framePlaying(play: Play, k: number, u: number): Frame {
  const f = frameAt(play, k)
  const step = play.steps[k]
  if (!step) return f
  const t = ease(u)
  const moved: Frame = { off: f.off.map((p) => ({ ...p })), def: f.def.map((p) => ({ ...p })), holder: f.holder, ball: f.ball }
  for (const a of step.actions) {
    if (a.kind === 'pass') continue
    const pts = smooth(anchored(play, k, a))
    const p = pointAt(pts, a.who >= 5 ? ease(Math.max(0, (u - 0.12) / 0.88)) : t) // the defense reacts a beat late
    if (a.who < 5) moved.off[a.who] = p
    else moved.def[a.who - 5] = p
  }
  const pass = step.actions.find((a) => a.kind === 'pass')
  if (pass && pass.to != null && u > 0.55) {
    const tt = ease((u - 0.55) / 0.45)
    moved.ball = passPoint(moved.off[pass.who], moved.off[pass.to], tt)
    if (u >= 1) moved.holder = pass.to
  } else moved.ball = moved.off[f.holder]
  return moved
}

interface Props {
  play: Play
  step: number
  tool: Tool
  anim?: Anim | null
  /** Faint comparison lines (Predict: what you drew). */
  ghost?: Action[]
  /** Only the offense can be drawn for (Predict). */
  offenseOnly?: boolean
  readOnly?: boolean
  onEdit?: (fn: (p: Play) => Play) => void
}

type Gesture =
  | { t: 'drag'; who: number; p: Pt }
  | { t: 'ball'; p: Pt }
  | { t: 'line'; who: number; kind: Kind; pts: Pt[] }
  | { t: 'pass'; who: number; p: Pt }
  | { t: 'ink'; pts: [number, number, number][] }

/** The coach's board: an SVG half court you draw on. */
export function Court({ play, step, tool, anim, ghost, offenseOnly, readOnly, onEdit }: Props) {
  const svg = useRef<SVGSVGElement>(null)
  const [g, setG] = useState<Gesture | null>(null)
  const base = useMemo(() => frameAt(play, step), [play, step])
  const fr = anim ? framePlaying(play, anim.k, anim.u) : base
  const s = play.steps[step]
  const showDef = play.showDef

  const at = (e: React.PointerEvent): Pt => {
    const r = svg.current!.getBoundingClientRect()
    return { x: 100 - ((e.clientX - r.left) / r.width) * 100, y: 100 - ((e.clientY - r.top) / r.height) * 100 }
  }

  const down = (e: React.PointerEvent) => {
    if (readOnly || anim || !onEdit) return
    const p = at(e)
    svg.current?.setPointerCapture?.(e.pointerId)
    if (tool === 'erase') {
      const id = (e.target as Element).closest('[data-id]')?.getAttribute('data-id')
      if (id) onEdit((pl) => { const n = structuredClone(pl); const st = n.steps[step]; st.actions = st.actions.filter((a) => a.id !== id); st.ink = st.ink.filter((i) => i.id !== id); return n })
      return
    }
    if (tool === 'pen') { setG({ t: 'ink', pts: [[100 - p.x, 100 - p.y, e.pressure || 0.5]] }); return }
    const ballHit = Math.hypot(base.ball.x - 2.4 - p.x, base.ball.y + 2.4 - p.y) < 2.2
    if (tool === 'move' && ballHit) { setG({ t: 'ball', p }); return }
    const who = hit(base, p, TOK * 1.5, showDef && !offenseOnly)
    if (who < 0) return
    if (tool === 'move') setG({ t: 'drag', who, p })
    else if (tool === 'pass') { if (who < 5) setG({ t: 'pass', who: base.holder, p }) }
    else if (who < 5 || tool === 'cut' || tool === 'screen') setG({ t: 'line', who, kind: who >= 5 ? 'cut' : tool, pts: [posOf(base, who), p] })
  }

  const move = (e: React.PointerEvent) => {
    if (!g) return
    const p = at(e)
    if (g.t === 'drag' || g.t === 'ball' || g.t === 'pass') setG({ ...g, p })
    else if (g.t === 'line') { const lp = last(g.pts); if (Math.hypot(lp.x - p.x, lp.y - p.y) > 0.5) setG({ ...g, pts: [...g.pts, p] }) }
    else if (g.t === 'ink') setG({ ...g, pts: [...g.pts, [100 - p.x, 100 - p.y, e.pressure || 0.5]] })
  }

  const up = () => {
    if (!g || !onEdit) return setG(null)
    if (g.t === 'drag') onEdit((pl) => movePlayer(pl, step, g.who, g.p))
    else if (g.t === 'ball') {
      const who = hit(base, g.p, 8, false)
      if (who >= 0) onEdit((pl) => giveBall(pl, step, who))
    } else if (g.t === 'pass') {
      const to = hit(base, g.p, TOK * 1.8, false)
      if (to >= 0 && to !== g.who)
        onEdit((pl) => { const n = structuredClone(pl); const st = n.steps[step]; st.actions = [...st.actions.filter((a) => a.kind !== 'pass'), { id: uid(), kind: 'pass', who: g.who, to, path: [] }]; return n })
    } else if (g.t === 'line') {
      const pts = simplify(g.pts)
      if (length(g.pts) > 3) {
        const a: Action = { id: uid(), kind: g.kind, who: g.who, path: pts.map((q) => ({ x: +q.x.toFixed(2), y: +q.y.toFixed(2) })) }
        // one move per player per step: a new line replaces the old one
        onEdit((pl) => { const n = structuredClone(pl); const st = n.steps[step]; st.actions = [...st.actions.filter((x) => x.kind === 'pass' || x.who !== g.who), a]; return n })
      }
    } else if (g.t === 'ink' && g.pts.length > 2) {
      const ink = { id: uid(), pts: g.pts.map((q) => [+q[0].toFixed(2), +q[1].toFixed(2), +q[2].toFixed(2)] as [number, number, number]), zone: isLoop(g.pts) }
      onEdit((pl) => { const n = structuredClone(pl); n.steps[step].ink.push(ink); return n })
    }
    setG(null)
  }

  // live preview of a drag
  const shown: Frame = g?.t === 'drag'
    ? { ...fr, off: fr.off.map((p, i) => (i === g.who ? g.p : p)), def: fr.def.map((p, i) => (i + 5 === g.who ? g.p : p)), ball: g.who === fr.holder ? g.p : fr.ball }
    : fr
  const ballAt = g?.t === 'ball' ? g.p : shown.ball

  const lines = anim ? (play.steps[anim.k]?.actions ?? []) : (s?.actions ?? [])
  const lineStep = anim ? anim.k : step
  const ink = (anim ? play.steps[anim.k] : s)?.ink ?? []

  return (
    <svg
      ref={svg} viewBox="0 0 100 100" className={`court-board tool-${tool}${readOnly ? ' ro' : ''}`}
      onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={() => setG(null)}
      role="img" aria-label={`Half court, step ${step + 1}`}
    >
      <CourtLines />
      <g className="ink">
        {ink.map((i) => i.zone
          ? <path key={i.id} data-id={i.id} d={zoneD(i.pts)} className="zone" />
          : <path key={i.id} data-id={i.id} d={inkD(i.pts)} className="pen" />)}
        {g?.t === 'ink' && <path d={inkD(g.pts)} className="pen live" />}
      </g>
      <g className={`lines${anim ? ' faded' : ''}`}>
        {ghost?.map((a) => <Line key={'g' + a.id} a={a} pts={a.kind === 'pass' ? [] : anchored(play, lineStep, a)} f={base} ghost />)}
        {lines.filter((a) => showDef || a.who < 5).map((a) => (
          <Line key={a.id} a={a} pts={a.kind === 'pass' ? [] : anchored(play, lineStep, a)} f={anim ? frameAt(play, anim.k) : base} />
        ))}
        {g?.t === 'line' && <Line a={{ id: 'live', kind: g.kind, who: g.who, path: g.pts }} pts={smooth(simplify(g.pts, 0.4))} f={base} live />}
        {g?.t === 'pass' && <path d={polyD([base.off[g.who], g.p])} className="ln pass live" />}
      </g>
      <g className="tokens">
        {showDef && shown.def.map((p, i) => {
          const q = toSvg(p)
          return (
            <g key={'d' + i} className="tok def" transform={`translate(${q.x} ${q.y})`}>
              <rect x={-TOK} y={-TOK} width={TOK * 2} height={TOK * 2} rx={1.2} />
              <text dy="1">X{i + 1}</text>
            </g>
          )
        })}
        {shown.off.map((p, i) => {
          const q = toSvg(p)
          return (
            <g key={'o' + i} className={`tok off${i === shown.holder ? ' has' : ''}`} transform={`translate(${q.x} ${q.y})`}>
              <circle r={TOK} />
              <text dy="1.25">{i + 1}</text>
            </g>
          )
        })}
        {(() => { const q = toSvg(ballAt); const inAir = anim && ballAt !== shown.off[shown.holder]; return <circle className="ball" cx={q.x + (inAir || g?.t === 'ball' ? 0 : 2.4)} cy={q.y - (inAir || g?.t === 'ball' ? 0 : 2.4)} r={1.5} /> })()}
      </g>
    </svg>
  )
}

function Line({ a, pts: raw, f, ghost, live }: { a: Action; pts: Pt[]; f: Frame; ghost?: boolean; live?: boolean }) {
  const cls = `ln ${a.kind}${a.who >= 5 ? ' d' : ''}${ghost ? ' ghost' : ''}${live ? ' live' : ''}`
  if (a.kind === 'pass') {
    if (a.to == null) return null
    const arr = passArrow(f.off[a.who], f.off[a.to])
    const lab = toSvg(toward(f.off[a.who], f.off[a.to], 0.5))
    return (
      <g data-id={ghost ? undefined : a.id} className={cls}>
        <path d={arr.d} className="hitpad" />
        <path d={arr.d} />
        <polygon points={headAt(arr.ex, arr.ey, arr.angle)} className="head" />
        {a.label && !ghost && <text className="lab" x={lab.x} y={lab.y - 2}>{a.label}</text>}
      </g>
    )
  }
  const pts = trim(live ? raw : smooth(raw), TOK + 0.4, a.kind === 'screen' ? 0.2 : 1.2)
  if (pts.length < 2) return null
  const d = a.kind === 'dribble' ? zigzagD(pts) : polyD(pts)
  const bar = a.kind === 'screen' ? screenBar(pts) : null
  const mid = toSvg(pointAt(pts, 0.5))
  return (
    <g data-id={ghost || live ? undefined : a.id} className={cls}>
      <path d={polyD(pts)} className="hitpad" />
      <path d={d} />
      {bar ? <line {...bar} className="bar" /> : <polygon points={arrowHead(pts)} className="head" />}
      {a.label && !ghost && <text className="lab" x={mid.x} y={mid.y - 2}>{a.label}</text>}
    </g>
  )
}

function headAt(x: number, y: number, ang: number, s = 2.2) {
  const c = Math.cos(ang), sn = Math.sin(ang)
  const P = (dx: number, dy: number) => `${(x + dx * c - dy * sn).toFixed(2)},${(y + dx * sn + dy * c).toFixed(2)}`
  return [P(s * 0.4, 0), P(-s * 0.75, s * 0.55), P(-s * 0.75, -s * 0.55)].join(' ')
}

/** FIBA half court in The Floor's coordinates (same geometry as the Floor's court). */
function CourtLines() {
  return (
    <g className="court-lines" fill="none">
      <rect x="0" y="0" width="100" height="100" className="floor" />
      <rect x="33.67" y="58.57" width="32.67" height="41.43" className="paint" />
      <path d="M 38 58.57 A 12 12.86 0 0 1 62 58.57" />
      <path d="M 38 58.57 A 12 12.86 0 0 0 62 58.57" strokeDasharray="1.5 1.5" />
      <path d="M 6 100 L 6 78.6 A 45 48.21 0 0 1 94 78.6 L 94 100" />
      <path d="M 41.67 88.75 A 8.33 8.93 0 0 1 58.33 88.75" opacity=".7" />
      <path d="M 38 0 A 12 12.86 0 0 0 62 0" />
      <line x1="44" y1="91.43" x2="56" y2="91.43" className="board-line" />
      <ellipse cx="50" cy="88.75" rx="2.1" ry="2.25" className="rim" />
    </g>
  )
}
