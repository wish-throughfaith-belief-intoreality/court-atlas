import { describe, expect, it } from 'vitest'
import { Rating } from 'ts-fsrs'
import { ratingFor } from './rating'
import { glowFor, isUnlocked, levelFor, type PlaceEvidence } from './mastery'
import { buildWarmup, interleave, type QueueEntry } from './queue'
import { checkPlan } from './plancheck'
import type { FsrsCardRow, Item, Place, ReviewLog } from './types'

const item = (id: string): Item => ({ id, placeId: 'p', type: 'cue_card', prompt: '', answer: '', hints: ['', '', ''] })
const card = (itemId: string, stability: number, due = '2026-01-01T00:00:00Z'): FsrsCardRow => ({
  itemId, due, stability, difficulty: 5, elapsed_days: 0, scheduled_days: 0, learning_steps: 0, reps: 1, lapses: 0, state: 2,
})
const rev = (itemId: string, at: string, rating: number, hintRung = 0): ReviewLog => ({
  itemId, placeId: 'p', rating, hintRung, guessedFirst: false, latencyMs: 1000, reviewedAt: at, stabilityBefore: 0, stateBefore: 0,
})
const empty = (): PlaceEvidence => ({ items: [item('a')], cards: [card('a', 1)], reviews: [], reps: [], guesses: [] })

describe('ratingFor', () => {
  it('maps the hint ladder', () => {
    expect(ratingFor(0, true)).toBe(Rating.Good)
    expect(ratingFor(0, true, true)).toBe(Rating.Easy)
    expect(ratingFor(1, true)).toBe(Rating.Hard)
    expect(ratingFor(2, true, true)).toBe(Rating.Hard)
    expect(ratingFor(3, true)).toBe(Rating.Again)
    expect(ratingFor(4, true)).toBe(Rating.Again)
    expect(ratingFor(0, false)).toBe(Rating.Again)
  })
})

describe('levelFor', () => {
  it('starts in fog', () => expect(levelFor(empty())).toBe(0))

  it('is spotted after a guess', () => {
    const e = empty()
    e.guesses.push({ placeId: 'p', text: 'x', wasCorrect: false, scouted: false, madeAt: '2026-01-01T00:00:00Z' })
    expect(levelFor(e)).toBe(1)
  })

  it('needs a gap of a day for recalled', () => {
    const e = empty()
    e.reviews = [rev('a', '2026-01-01T10:00:00Z', Rating.Good), rev('a', '2026-01-01T12:00:00Z', Rating.Good)]
    expect(levelFor(e)).toBe(1)
    e.reviews.push(rev('a', '2026-01-02T09:00:00Z', Rating.Hard, 2))
    expect(levelFor(e)).toBe(2)
  })

  it('does not count a miss after a gap', () => {
    const e = empty()
    e.reviews = [rev('a', '2026-01-01T10:00:00Z', Rating.Good), rev('a', '2026-01-03T10:00:00Z', Rating.Again)]
    expect(levelFor(e)).toBe(1)
  })

  it('is fluent only when every card is stable and last answer unaided', () => {
    const e = empty()
    e.items.push(item('b'))
    e.cards = [card('a', 30), card('b', 10)]
    e.reviews = [rev('a', '2026-01-01T10:00:00Z', 3), rev('a', '2026-01-05T10:00:00Z', 3), rev('b', '2026-01-05T10:00:00Z', 3)]
    expect(levelFor(e)).toBe(2)
    e.cards[1].stability = 25
    expect(levelFor(e)).toBe(3)
    e.reviews.push(rev('b', '2026-02-01T10:00:00Z', Rating.Hard, 1))
    expect(levelFor(e)).toBe(2)
  })

  it('needs a real log for applied, and fluency first', () => {
    const e = empty()
    e.cards = [card('a', 30)]
    e.reviews = [rev('a', '2026-01-01T10:00:00Z', 3), rev('a', '2026-01-05T10:00:00Z', 3)]
    expect(levelFor(e)).toBe(3)
    e.reps.push({ placeId: 'p', kind: 'plan_run', doneAt: '2026-01-06T00:00:00Z' })
    expect(levelFor(e)).toBe(4)
    e.cards = [card('a', 3)]
    expect(levelFor(e)).toBe(2)
  })
})

describe('unlocking and glow', () => {
  it('unlocks at level 2 on every prerequisite', () => {
    const edges = [{ from: 'a', to: 'c' }, { from: 'b', to: 'c' }]
    expect(isUnlocked('c', edges, new Map([['a', 2], ['b', 1]]))).toBe(false)
    expect(isUnlocked('c', edges, new Map([['a', 2], ['b', 3]]))).toBe(true)
    expect(isUnlocked('a', edges, new Map())).toBe(true)
  })
  it('averages retrievability', () => {
    expect(glowFor([])).toBeNull()
    expect(glowFor([0.5, 1])).toBe(0.75)
  })
})

describe('warm-up queue', () => {
  const place = (id: string, region: Place['region']) => ({ id, region }) as Place
  const entry = (id: string, region: Place['region'], r: number, due = '2026-01-01T00:00:00Z'): QueueEntry => ({
    card: card(id, 1, due), item: item(id), place: place(id, region), retrievability: r,
  })
  const now = new Date('2026-01-02T00:00:00Z')

  it('takes due cards, weakest first, within caps', () => {
    const q = buildWarmup(
      [entry('a', 'offense', 0.9), entry('b', 'offense', 0.2), entry('c', 'defense', 0.5), entry('d', 'defense', 0.1, '2026-02-01T00:00:00Z')],
      now,
      { max: 8, remainingToday: 2 },
    )
    expect(q.map((e) => e.item.id).sort()).toEqual(['b', 'c'])
  })

  it('interleaves regions', () => {
    const out = interleave(['o1', 'o2', 'o3', 'd1'], (s) => s[0])
    expect(out).toEqual(['o1', 'd1', 'o2', 'o3'])
  })
})

describe('checkPlan', () => {
  it('asks about all-blocked plans and cue overload', () => {
    const notes = checkPlan({
      date: '2026-01-01', goal: '', status: 'draft',
      segments: [{ placeId: 'p', minutes: 20, drill: 'Form shooting', drillType: 'blocked', cues: 'elbow in, follow through, legs' }],
    }, 10)
    const text = notes.map((n) => n.text).join(' ')
    expect(text).toMatch(/over your 10-minute/)
    expect(text).toMatch(/blocked practice/)
    expect(text).toMatch(/more than two cues/)
  })
})
