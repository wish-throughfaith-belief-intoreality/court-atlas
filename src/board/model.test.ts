import { describe, expect, it } from 'vitest'
import { blankPlay, frameAt, giveBall, judge, metres, movePlayer, parsePredictId, playFromSet, predictId, predictableSteps, type LibSet, type Play } from './model'
import { isLoop, pointAt, simplify, smooth } from './geometry'

const withSteps = (): Play => {
  const p = blankPlay('t')
  p.steps = [
    { note: '', ink: [], actions: [
      { id: 'a', kind: 'dribble', who: 0, path: [p.off[0], { x: 60, y: 60 }] },
      { id: 'b', kind: 'cut', who: 3, path: [p.off[3], { x: 30, y: 30 }, { x: 40, y: 20 }] },
    ] },
    { note: '', ink: [], actions: [{ id: 'c', kind: 'pass', who: 0, to: 3, path: [] }] },
    { note: '', ink: [], actions: [] },
  ]
  return p
}

describe('board model', () => {
  it('replays steps to find positions and the ball', () => {
    const p = withSteps()
    expect(frameAt(p, 0).off[0]).toEqual({ x: 50, y: 66 })
    expect(frameAt(p, 1).off[0]).toEqual({ x: 60, y: 60 })
    expect(frameAt(p, 1).off[3]).toEqual({ x: 40, y: 20 })
    expect(frameAt(p, 1).holder).toBe(0)
    expect(frameAt(p, 2).holder).toBe(3)
    expect(frameAt(p, 2).ball).toEqual({ x: 40, y: 20 })
  })

  it('dragging a player edits the move that put them there, or their start', () => {
    const p = withSteps()
    const a = movePlayer(p, 2, 3, { x: 45, y: 25 })
    expect(a.steps[0].actions[1].path.at(-1)).toEqual({ x: 45, y: 25 })
    expect(a.off[3]).toEqual(p.off[3])
    const b = movePlayer(p, 2, 1, { x: 20, y: 55 })
    expect(b.off[1]).toEqual({ x: 20, y: 55 })
    expect(p.off[1]).toEqual({ x: 18, y: 50 }) // original untouched
  })

  it('handing the ball over changes the latest pass, or the starting holder', () => {
    const p = withSteps()
    expect(giveBall(p, 2, 4).steps[1].actions[0].to).toBe(4)
    expect(giveBall(p, 1, 2).holder).toBe(2)
  })

  it('measures metres on the FIBA half court', () => {
    expect(metres({ x: 0, y: 0 }, { x: 100, y: 0 })).toBeCloseTo(15)
    expect(metres({ x: 0, y: 0 }, { x: 0, y: 100 })).toBeCloseTo(14)
  })

  it('turns a keyframed Floor set into steps of actions', () => {
    const set: LibSet = { id: 'x', name: 'X', desc: '', beats: [
      { off: [[50, 60], [10, 10], [90, 10], [40, 40], [60, 40]], ball: [50, 60], def: [[50, 55], [12, 14], [88, 14], [42, 36], [58, 36]], types: { 4: 'screen' }, act: 'Set' },
      { off: [[60, 55], [10, 10], [90, 10], [40, 40], [55, 55]], ball: [60, 55], def: [[58, 52], [12, 14], [88, 14], [42, 36], [55, 50]], types: { 4: 'roll' } },
      { off: [[60, 55], [10, 10], [90, 10], [40, 40], [52, 20]], ball: [52, 20], def: [[58, 52], [12, 14], [88, 14], [42, 36], [52, 30]] },
    ] }
    const p = playFromSet(set)
    expect(p.steps).toHaveLength(3)
    const s0 = p.steps[0].actions
    expect(s0.find((a) => a.who === 4)?.kind).toBe('screen')
    expect(s0.find((a) => a.who === 0)?.kind).toBe('dribble')
    expect(p.steps[1].actions.find((a) => a.kind === 'pass')).toMatchObject({ who: 0, to: 4, path: [] })
    expect(p.steps[1].actions.find((a) => a.who === 4)?.label).toBe('Roll')
    expect(predictableSteps(p)).toEqual([0, 1])
  })

  it('judges a prediction by kind and end spot', () => {
    const real = withSteps()
    const mine = [
      { id: 'm1', kind: 'dribble' as const, who: 0, path: [real.off[0], { x: 61, y: 61 }] },
      { id: 'm2', kind: 'dribble' as const, who: 3, path: [real.off[3], { x: 40, y: 20 }] },
    ]
    const r = judge(real.steps[0].actions, mine, real, 0)
    expect(r.verdicts.map((v) => v.ok)).toEqual([true, false]) // 3 cuts, not dribbles
    expect(r.score).toBe(0.5)
    const far = judge(real.steps[0].actions, [{ ...mine[0], path: [real.off[0], { x: 80, y: 80 }] }], real, 0)
    expect(far.verdicts[0].ok).toBe(false)
    const pass = judge(real.steps[1].actions, [{ id: 'p', kind: 'pass', who: 0, to: 3, path: [] }], real, 1)
    expect(pass.score).toBe(1)
  })

  it('lets a tiny shuffle count as standing still', () => {
    const real = withSteps()
    real.steps[0].actions.push({ id: 's', kind: 'cut', who: 1, path: [real.off[1], { x: 22, y: 52 }] })
    const r = judge(real.steps[0].actions, [], real, 0)
    expect(r.verdicts.find((v) => v.who === 1)?.ok).toBe(true)
  })

  it('round-trips predict ids', () => {
    expect(parsePredictId(predictId('set-horns', 2))).toEqual({ key: 'set-horns', step: 2 })
    expect(parsePredictId('m01-q1')).toBeNull()
  })
})

describe('board geometry', () => {
  it('simplifies jitter and walks a path', () => {
    const line = Array.from({ length: 30 }, (_, i) => ({ x: i, y: (i % 2) * 0.2 }))
    expect(simplify(line)).toHaveLength(2)
    const pts = smooth([{ x: 0, y: 0 }, { x: 10, y: 0 }, { x: 10, y: 10 }])
    expect(pointAt(pts, 0)).toEqual({ x: 0, y: 0 })
    expect(pointAt(pts, 1)).toEqual({ x: 10, y: 10 })
  })
  it('spots a closed loop as a zone', () => {
    const ring = Array.from({ length: 40 }, (_, i) => [50 + 10 * Math.cos((i / 39) * Math.PI * 2), 50 + 10 * Math.sin((i / 39) * Math.PI * 2), 0.5] as [number, number, number])
    expect(isLoop(ring)).toBe(true)
    expect(isLoop(ring.slice(0, 15))).toBe(false)
  })
})
