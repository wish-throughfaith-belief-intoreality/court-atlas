// The Coach's Board data model. A play is a starting formation plus a list of
// steps; each step holds the actions drawn on it (cuts, passes, dribbles,
// screens) and its freehand ink. Positions at any step are derived by
// replaying earlier steps, so nothing is stored twice.
//
// The "start formation + steps of actions" shape follows fengqq/playboard
// (MIT, https://github.com/fengqq/playboard); the code here is our own.
//
// Coordinates are The Floor's: x 0-100 across the 15 m FIBA half court,
// y 0-100 from the baseline (0) to half court (100) over 14 m.

export interface Pt { x: number; y: number }
export type Kind = 'cut' | 'pass' | 'dribble' | 'screen'
export const KINDS: Kind[] = ['cut', 'pass', 'dribble', 'screen']
export const KIND_WORD: Record<Kind, string> = { cut: 'Cut', pass: 'Pass', dribble: 'Dribble', screen: 'Screen' }

/** Players 0-4 are the offense (1-5), 5-9 the defense (X1-X5). */
export interface Action {
  id: string
  kind: Kind
  who: number
  /** Pass receiver (0-4). */
  to?: number
  /** Drawn path. Its first point is re-anchored to the player's position at the start of the step. */
  path: Pt[]
  /** Optional coaching word for the line, e.g. "Back screen". */
  label?: string
}

export interface Ink {
  id: string
  /** Pen points with pressure, as perfect-freehand takes them. */
  pts: [number, number, number][]
  /** A closed loop, drawn as a shaded area. */
  zone?: boolean
}

export interface Step {
  title?: string
  note: string
  actions: Action[]
  ink: Ink[]
}

export interface Play {
  id?: number
  name: string
  desc?: string
  off: Pt[]
  def: Pt[]
  /** Offensive player holding the ball at the start (0-4). */
  holder: number
  steps: Step[]
  showDef: boolean
  /** Where it came from, e.g. "set:horns" for a copy of a course set. */
  from?: string
  createdAt: string
  updatedAt: string
}

export interface Frame {
  off: Pt[]
  def: Pt[]
  holder: number
  /** Ball position (follows the holder unless a pass is in the air). */
  ball: Pt
}

export const M_PER_X = 0.15
export const M_PER_Y = 0.14
/** Distance in metres on the FIBA half court. */
export const metres = (a: Pt, b: Pt) => Math.hypot((a.x - b.x) * M_PER_X, (a.y - b.y) * M_PER_Y)

let seq = 0
export const uid = () => Date.now().toString(36) + (seq++).toString(36) + Math.random().toString(36).slice(2, 5)

export const emptyStep = (): Step => ({ note: '', actions: [], ink: [] })

/** Five out with the defense in front, ball on top. */
export function blankPlay(name = 'Untitled play', now = new Date()): Play {
  const off: Pt[] = [{ x: 50, y: 66 }, { x: 18, y: 50 }, { x: 82, y: 50 }, { x: 6, y: 14 }, { x: 94, y: 14 }]
  return {
    name, off, holder: 0,
    def: off.map((p) => toward(p, RIM, 0.22)),
    steps: [emptyStep()], showDef: true,
    createdAt: now.toISOString(), updatedAt: now.toISOString(),
  }
}

export const RIM: Pt = { x: 50, y: 11.25 }
export const clampPt = (p: Pt): Pt => ({ x: Math.max(2, Math.min(98, p.x)), y: Math.max(2, Math.min(98, p.y)) })
export const toward = (a: Pt, b: Pt, t: number): Pt => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t })
export const last = <T,>(a: T[]) => a[a.length - 1]

/** Positions at the start of step k (k = steps.length gives the end of the play). */
export function frameAt(play: Play, k: number): Frame {
  const off = play.off.map((p) => ({ ...p }))
  const def = play.def.map((p) => ({ ...p }))
  let holder = play.holder
  for (let j = 0; j < Math.min(k, play.steps.length); j++) {
    for (const a of play.steps[j].actions) {
      if (a.kind === 'pass') { if (a.to != null) holder = a.to; continue }
      const end = last(a.path)
      if (!end) continue
      if (a.who < 5) off[a.who] = { ...end }
      else def[a.who - 5] = { ...end }
    }
  }
  return { off, def, holder, ball: { ...off[holder] } }
}

export const posOf = (f: Frame, who: number) => (who < 5 ? f.off[who] : f.def[who - 5])

/** The path as it will be run: first point pinned to where the player stands at the start of the step. */
export function anchored(play: Play, k: number, a: Action): Pt[] {
  const f = frameAt(play, k)
  if (a.kind === 'pass') return [f.off[a.who], f.off[a.to ?? a.who]]
  return [posOf(f, a.who), ...a.path.slice(1)]
}

/** Which step last moved this player before step k (-1 = nobody; the start formation). */
function lastMover(play: Play, k: number, who: number): Action | null {
  for (let j = k - 1; j >= 0; j--) {
    const a = [...play.steps[j].actions].reverse().find((x) => x.kind !== 'pass' && x.who === who)
    if (a) return a
  }
  return null
}

/**
 * Drag a player to p while viewing step k. If an earlier step moved them,
 * that move now ends at p; otherwise their starting spot changes.
 */
export function movePlayer(play: Play, k: number, who: number, p: Pt): Play {
  const next = structuredClone(play)
  const a = lastMover(next, k, who)
  if (a) a.path[a.path.length - 1] = clampPt(p)
  else if (who < 5) next.off[who] = clampPt(p)
  else next.def[who - 5] = clampPt(p)
  return next
}

/** Give the ball to an offensive player while viewing step k. */
export function giveBall(play: Play, k: number, who: number): Play {
  const next = structuredClone(play)
  // the latest pass before step k decides; change it, or the starting holder
  for (let j = k - 1; j >= 0; j--) {
    const p = [...next.steps[j].actions].reverse().find((x) => x.kind === 'pass')
    if (p) { p.to = who; return next }
  }
  next.holder = who
  return next
}

/** Nearest player to p within r units, offense first. */
export function hit(f: Frame, p: Pt, r: number, withDef: boolean): number {
  let best = -1, bd = r
  f.off.forEach((q, i) => { const d = Math.hypot(q.x - p.x, q.y - p.y); if (d < bd) { bd = d; best = i } })
  if (best >= 0 || !withDef) return best
  f.def.forEach((q, i) => { const d = Math.hypot(q.x - p.x, q.y - p.y); if (d < bd) { bd = d; best = i + 5 } })
  return best
}

/* ---------------- Course sets to plays ---------------- */

export interface LibBeat {
  off: [number, number][]
  ball: [number, number]
  def: [number, number][]
  act?: string
  note?: string
  types?: Record<number, string>
  pass?: string
}
export interface LibSet { id: string; name: string; desc: string; beats: LibBeat[] }

const SCREEN_WORDS = new Set(['screen', 'down', 'pin', 'back'])
const ROUTE_WORD: Record<string, string> = {
  cut: 'Cut', drive: 'Drive', screen: 'Ball screen', down: 'Down screen', pin: 'Pin down', back: 'Back screen', roll: 'Roll',
  slip: 'Slip', ghost: 'Ghost', pop: 'Pop', fade: 'Flare', dive: 'Dive', curl: 'Curl', lift: 'Lift', fill: 'Fill',
  entry: 'Entry pass', swing: 'Swing', pocket: 'Pocket pass', kick: 'Kick out', highlow: 'High-low', pass: 'Pass', skip: 'Skip pass',
}
const P = (a: [number, number]): Pt => ({ x: a[0], y: a[1] })

function nearest(list: Pt[], p: Pt) {
  let best = 0, bd = Infinity
  list.forEach((q, i) => { const d = Math.hypot(q.x - p.x, q.y - p.y); if (d < bd) { bd = d; best = i } })
  return best
}

/** Turn a Floor set (keyframed beats) into an editable play: one step per beat. */
export function playFromSet(set: LibSet, now = new Date()): Play {
  const b0 = set.beats[0]
  const steps: Step[] = set.beats.map((b, k) => {
    const nb = set.beats[k + 1]
    const actions: Action[] = []
    if (nb) {
      const holder = nearest(b.off.map(P), P(b.ball))
      b.off.forEach((p, i) => {
        const q = nb.off[i]
        if (Math.hypot(q[0] - p[0], q[1] - p[1]) < 1.5) return
        const t = b.types?.[i]
        const kind: Kind = t && SCREEN_WORDS.has(t) ? 'screen' : i === holder ? 'dribble' : 'cut'
        actions.push({ id: uid(), kind, who: i, path: [P(p), P(q)], label: t ? ROUTE_WORD[t] : undefined })
      })
      const to = nearest(nb.off.map(P), P(nb.ball))
      if (to !== holder) actions.push({ id: uid(), kind: 'pass', who: holder, to, path: [], label: b.pass ? ROUTE_WORD[b.pass] : undefined })
      b.def.forEach((p, i) => {
        const q = nb.def[i]
        if (q && Math.hypot(q[0] - p[0], q[1] - p[1]) >= 1.5) actions.push({ id: uid(), kind: 'cut', who: i + 5, path: [P(p), P(q)] })
      })
    }
    return { title: b.act, note: b.note ?? '', actions, ink: [] }
  })
  return {
    name: set.name, desc: set.desc, off: b0.off.map(P), def: b0.def.map(P),
    holder: nearest(b0.off.map(P), P(b0.ball)), steps, showDef: true, from: 'set:' + set.id,
    createdAt: now.toISOString(), updatedAt: now.toISOString(),
  }
}

/* ---------------- Predict the play ---------------- */

export interface Verdict {
  who: number
  kind: Kind
  label?: string
  /** What you drew for that player, if anything. */
  drew?: Action
  /** Metres between your end spot and the real one (moves only). */
  off?: number
  ok: boolean
  why: string
}

/** Metres within which a predicted end spot counts. */
export const PREDICT_TOL = 1.5

/**
 * Score your drawn step against the real one. Only the offense is scored:
 * every real move needs your line for that player, ending within 1.5 m, of
 * the same kind; every real pass needs your pass to the same receiver.
 */
export function judge(real: Action[], mine: Action[], realPlay: Play, k: number): { verdicts: Verdict[]; extra: Action[]; score: number } {
  const verdicts: Verdict[] = []
  const used = new Set<string>()
  for (const r of real.filter((a) => a.who < 5)) {
    if (r.kind === 'pass') {
      const m = mine.find((a) => a.kind === 'pass' && !used.has(a.id))
      if (m) used.add(m.id)
      const ok = !!m && m.to === r.to
      verdicts.push({ who: r.who, kind: 'pass', label: r.label, drew: m, ok,
        why: ok ? `Pass to ${r.to! + 1}. Right read.` : m ? `You passed to ${m.to! + 1}; the ball goes to ${r.to! + 1}.` : `You kept the ball; ${r.who + 1} passes to ${r.to! + 1}.` })
      continue
    }
    const m = mine.find((a) => a.kind !== 'pass' && a.who === r.who && !used.has(a.id))
    if (m) used.add(m.id)
    const run = anchored(realPlay, k, r)
    const end = last(run)
    const d = m ? metres(last(m.path), end) : undefined
    // a shuffle of under 1.5 m reads as standing still: no line is fine too
    if (metres(run[0], end) < PREDICT_TOL && (!m || d! <= PREDICT_TOL)) {
      verdicts.push({ who: r.who, kind: r.kind, label: r.label, drew: m, off: d, ok: true, why: `${r.who + 1} barely moves here.` })
      continue
    }
    const sameKind = !!m && m.kind === r.kind
    const ok = d != null && d <= PREDICT_TOL && sameKind
    const word = (r.label ?? KIND_WORD[r.kind]).toLowerCase()
    verdicts.push({ who: r.who, kind: r.kind, label: r.label, drew: m, off: d, ok,
      why: !m ? `You left ${r.who + 1} still; they ${word}.`
        : ok ? `${r.who + 1}: ${word}, ${d!.toFixed(1)} m from the spot.`
        : !sameKind ? `${r.who + 1} does move there, but it's a ${word}, not a ${KIND_WORD[m.kind].toLowerCase()}.`
        : `${r.who + 1}: right action, but ${d!.toFixed(1)} m from the spot.` })
  }
  const extra = mine.filter((a) => !used.has(a.id) && a.who < 5)
  const score = verdicts.length ? verdicts.filter((v) => v.ok).length / verdicts.length : 1
  return { verdicts, extra, score }
}

/** Steps worth predicting: ones where the offense does something. */
export const predictableSteps = (p: Play) => p.steps.map((s, k) => (s.actions.some((a) => a.who < 5) ? k : -1)).filter((k) => k >= 0)

export const predictId = (playKey: string, k: number) => `predict:${playKey}:${k}`
export function parsePredictId(id: string): { key: string; step: number } | null {
  const m = /^predict:(.+):(\d+)$/.exec(id)
  return m ? { key: m[1], step: Number(m[2]) } : null
}
