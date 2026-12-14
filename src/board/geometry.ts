// Line geometry for the board: simplify a drawn stroke, smooth it, walk it
// for animation, and draw the coaching notation (zigzag dribble, screen bar,
// arrowheads). Board points use Floor coordinates (y up from the baseline);
// toSvg flips y for the 0-100 SVG viewBox and mirrors x, so with the basket at the
// bottom the offense's left is on the right of the screen (coaches' convention).

import { getStroke } from 'perfect-freehand'
import { getArrow } from 'perfect-arrows'
import type { Pt } from './model'

export const toSvg = (p: Pt) => ({ x: 100 - p.x, y: 100 - p.y })
const f = (n: number) => +n.toFixed(2)

/** Ramer-Douglas-Peucker: keep the shape, drop the jitter. */
export function simplify(pts: Pt[], eps = 0.8): Pt[] {
  if (pts.length < 3) return pts
  const a = pts[0], b = pts[pts.length - 1]
  let idx = -1, max = 0
  const L = Math.hypot(b.x - a.x, b.y - a.y) || 1
  for (let i = 1; i < pts.length - 1; i++) {
    const p = pts[i]
    const d = Math.abs((b.y - a.y) * p.x - (b.x - a.x) * p.y + b.x * a.y - b.y * a.x) / L
    if (d > max) { max = d; idx = i }
  }
  if (max <= eps) return [a, b]
  return [...simplify(pts.slice(0, idx + 1), eps).slice(0, -1), ...simplify(pts.slice(idx), eps)]
}

/** Catmull-Rom through the points, sampled densely (so walking it is smooth). */
export function smooth(pts: Pt[], perSeg = 12): Pt[] {
  if (pts.length < 3) return pts
  const out: Pt[] = [pts[0]]
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] ?? p2
    for (let s = 1; s <= perSeg; s++) {
      const t = s / perSeg, t2 = t * t, t3 = t2 * t
      const c = (a: number, b: number, c2: number, d: number) =>
        0.5 * (2 * b + (-a + c2) * t + (2 * a - 5 * b + 4 * c2 - d) * t2 + (-a + 3 * b - 3 * c2 + d) * t3)
      out.push({ x: c(p0.x, p1.x, p2.x, p3.x), y: c(p0.y, p1.y, p2.y, p3.y) })
    }
  }
  return out
}

export function length(pts: Pt[]) {
  let L = 0
  for (let i = 1; i < pts.length; i++) L += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y)
  return L
}

/** The point a fraction t of the way along the polyline. */
export function pointAt(pts: Pt[], t: number): Pt {
  if (pts.length === 1) return pts[0]
  const want = Math.max(0, Math.min(1, t)) * length(pts)
  let run = 0
  for (let i = 1; i < pts.length; i++) {
    const seg = Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y)
    if (run + seg >= want) {
      const u = seg ? (want - run) / seg : 0
      return { x: pts[i - 1].x + (pts[i].x - pts[i - 1].x) * u, y: pts[i - 1].y + (pts[i].y - pts[i - 1].y) * u }
    }
    run += seg
  }
  return pts[pts.length - 1]
}

/** Trim a fraction-free distance off both ends (so lines start and stop at the token's edge). */
export function trim(pts: Pt[], start: number, end: number): Pt[] {
  const L = length(pts)
  if (L <= start + end + 0.5) return pts
  const out: Pt[] = []
  const n = Math.max(2, Math.ceil(L / 0.6))
  for (let i = 0; i <= n; i++) out.push(pointAt(pts, (start + (L - start - end) * (i / n)) / L))
  return out
}

export const polyD = (pts: Pt[]) => pts.map((p, i) => { const s = toSvg(p); return (i ? 'L' : 'M') + f(s.x) + ' ' + f(s.y) }).join(' ')

/** A dribble line: a zigzag riding the path, flat for the last stretch so the arrowhead reads. */
export function zigzagD(pts: Pt[], amp = 1.1, wave = 2.4): string {
  const L = length(pts)
  if (L < 3) return polyD(pts)
  const out: Pt[] = []
  const flat = Math.min(3, L * 0.25)
  const n = Math.max(2, Math.floor((L - flat) / (wave / 2)))
  for (let i = 0; i <= n; i++) {
    const d = ((L - flat) * i) / n
    const p = pointAt(pts, d / L), q = pointAt(pts, Math.min(L, d + 0.2) / L)
    const dx = q.x - p.x, dy = q.y - p.y, l = Math.hypot(dx, dy) || 1
    const side = i === 0 || i === n ? 0 : i % 2 ? 1 : -1
    out.push({ x: p.x - (dy / l) * amp * side, y: p.y + (dx / l) * amp * side })
  }
  out.push(pts[pts.length - 1])
  return polyD(out)
}

/** Direction of the last bit of the path, in board space. */
export function endDir(pts: Pt[]): Pt {
  const L = length(pts)
  const a = pointAt(pts, Math.max(0, L - 2) / (L || 1)), b = pts[pts.length - 1]
  const dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy) || 1
  return { x: dx / l, y: dy / l }
}

/** Arrowhead polygon points (SVG space) at the end of the path. */
export function arrowHead(pts: Pt[], size = 2.2): string {
  const e = toSvg(pts[pts.length - 1]), d0 = endDir(pts), d = { x: d0.x, y: -d0.y }
  const n = { x: -d.y, y: d.x }
  const tip = { x: e.x + d.x * size * 0.4, y: e.y + d.y * size * 0.4 }
  const b = { x: e.x - d.x * size * 0.75, y: e.y - d.y * size * 0.75 }
  return [tip, { x: b.x + n.x * size * 0.55, y: b.y + n.y * size * 0.55 }, { x: b.x - n.x * size * 0.55, y: b.y - n.y * size * 0.55 }].map((p) => f(p.x) + ',' + f(p.y)).join(' ')
}

/** Screen bar: a short line across the end of the path. */
export function screenBar(pts: Pt[], half = 2.2) {
  const e = toSvg(pts[pts.length - 1]), d0 = endDir(pts), n = { x: d0.y, y: d0.x }
  return { x1: f(e.x + n.x * half), y1: f(e.y + n.y * half), x2: f(e.x - n.x * half), y2: f(e.y - n.y * half) }
}

/** A pass: a gently bowed dashed arrow between two players (perfect-arrows). */
export function passArrow(a: Pt, b: Pt, pad = 3.2) {
  const s = toSvg(a), e = toSvg(b)
  const [sx, sy, cx, cy, ex, ey, ae] = getArrow(s.x, s.y, e.x, e.y, { bow: 0.12, stretch: 0.3, padStart: pad, padEnd: pad + 1.2 })
  return { d: `M${f(sx)} ${f(sy)} Q${f(cx)} ${f(cy)} ${f(ex)} ${f(ey)}`, ex, ey, angle: ae as number, mid: { x: cx, y: cy } }
}

/** Points along a pass's curve (SVG space in, board space out) for animating the ball. */
export function passPoint(a: Pt, b: Pt, t: number): Pt {
  const s = toSvg(a), e = toSvg(b)
  const [, , cx, cy] = getArrow(s.x, s.y, e.x, e.y, { bow: 0.12, stretch: 0.3 })
  const u = 1 - t
  const x = u * u * s.x + 2 * u * t * cx + t * t * e.x, y = u * u * s.y + 2 * u * t * cy + t * t * e.y
  return { x: 100 - x, y: 100 - y }
}

/** Freehand ink outline as an SVG path (perfect-freehand). Points are in SVG space already. */
export function inkD(pts: [number, number, number][], size = 0.9): string {
  const o = getStroke(pts, { size, thinning: 0.55, smoothing: 0.6, streamline: 0.45, simulatePressure: pts.every((p) => p[2] === 0.5) })
  if (!o.length) return ''
  return 'M' + o.map(([x, y]) => f(x) + ' ' + f(y)).join(' L') + ' Z'
}

/** A stroke that ends near where it began and encloses real area reads as a zone. */
export function isLoop(pts: [number, number, number][]): boolean {
  if (pts.length < 12) return false
  const a = pts[0], b = pts[pts.length - 1]
  let L = 0, area = 0
  for (let i = 1; i < pts.length; i++) {
    L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])
    area += pts[i - 1][0] * pts[i][1] - pts[i][0] * pts[i - 1][1]
  }
  return L > 20 && Math.hypot(a[0] - b[0], a[1] - b[1]) < Math.max(4, L * 0.12) && Math.abs(area / 2) > 40
}

export const zoneD = (pts: [number, number, number][]) => 'M' + pts.map((p) => f(p[0]) + ' ' + f(p[1])).join(' L') + ' Z'
