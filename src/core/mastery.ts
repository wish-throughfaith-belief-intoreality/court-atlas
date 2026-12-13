import type { Edge, FsrsCardRow, Guess, Item, ReviewLog, RepLog } from './types'
import { Rating } from 'ts-fsrs'

export const LEVELS = [
  { n: 0, name: 'Fog' },
  { n: 1, name: 'Spotted' },
  { n: 2, name: 'Recalled' },
  { n: 3, name: 'Fluent' },
  { n: 4, name: 'Applied' },
  { n: 5, name: 'Taught' },
] as const

/** Dials. All of these are starting guesses from the blueprint, to tune later. */
export const MASTERY_RULES = {
  /** "A gap of at least a day". 20h so a review at the same time tomorrow counts. */
  recallGapHours: 20,
  /** Level 3 needs every cue card's FSRS stability past this many days. */
  fluentStabilityDays: 21,
  /** Level a place must be at before a real-use log lifts it to 4. */
  appliedNeeds: 3,
}

export interface PlaceEvidence {
  items: Item[]
  cards: FsrsCardRow[]
  reviews: ReviewLog[]
  reps: RepLog[]
  guesses: Guess[]
}

/**
 * Pure function: what level the evidence supports right now.
 * Levels never drop; the caller keeps the max of this and the stored level.
 */
export function levelFor(e: PlaceEvidence, rules = MASTERY_RULES): number {
  let level = 0

  // 1 Spotted: a guess-first attempt (or any review) has happened.
  if (e.guesses.length > 0 || e.reviews.length > 0) level = 1
  else return 0

  // 2 Recalled: a correct answer (hints allowed) after a gap of at least a day
  // since the previous review of the same item.
  const byItem = new Map<string, ReviewLog[]>()
  for (const r of [...e.reviews].sort((a, b) => a.reviewedAt.localeCompare(b.reviewedAt))) {
    const list = byItem.get(r.itemId) ?? []
    list.push(r)
    byItem.set(r.itemId, list)
  }
  const gapMs = rules.recallGapHours * 3600_000
  let recalled = false
  for (const list of byItem.values()) {
    for (let i = 1; i < list.length; i++) {
      const gap = Date.parse(list[i].reviewedAt) - Date.parse(list[i - 1].reviewedAt)
      if (gap >= gapMs && list[i].rating !== Rating.Again) recalled = true
    }
  }
  if (!recalled) return level
  level = 2

  // 3 Fluent: every scheduled card has stability past the threshold, and the
  // latest review of each was unaided (rung 0).
  const scheduled = e.items.filter((i) => i.type === 'cue_card' || i.type === 'clip')
  const fluent =
    scheduled.length > 0 &&
    scheduled.every((item) => {
      const card = e.cards.find((c) => c.itemId === item.id)
      const last = byItem.get(item.id)?.at(-1)
      return !!card && card.stability >= rules.fluentStabilityDays && !!last && last.hintRung === 0
    })
  if (!fluent) return level
  level = 3

  // 4 Applied: used for real. Needs a log, never a claim.
  if (level >= rules.appliedNeeds && e.reps.length > 0) level = 4
  return level
}

/** A place unlocks when every prerequisite is at level 2 or more. */
export function isUnlocked(placeId: string, edges: Edge[], levels: Map<string, number>): boolean {
  return edges.filter((e) => e.to === placeId).every((e) => (levels.get(e.from) ?? 0) >= 2)
}

/** Glow: mean retrievability of a place's cards right now (0 to 1), or null if none. */
export function glowFor(retrievabilities: number[]): number | null {
  if (retrievabilities.length === 0) return null
  return retrievabilities.reduce((a, b) => a + b, 0) / retrievabilities.length
}
