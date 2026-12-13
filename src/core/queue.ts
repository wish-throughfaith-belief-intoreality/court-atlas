import type { FsrsCardRow, Item, Place } from './types'

export interface QueueEntry {
  card: FsrsCardRow
  item: Item
  place: Place
  retrievability: number
}

/**
 * Warm-up queue: due cards, lowest retrievability first, regions interleaved
 * (no two cards from the same region in a row when it can be avoided), then
 * cut to the session size and the remaining daily overdue allowance.
 */
export function buildWarmup(
  entries: QueueEntry[],
  now: Date,
  opts: { max: number; remainingToday: number },
): QueueEntry[] {
  const due = entries
    .filter((e) => Date.parse(e.card.due) <= now.getTime())
    .sort((a, b) => a.retrievability - b.retrievability)
  const limit = Math.max(0, Math.min(opts.max, opts.remainingToday))
  const picked = due.slice(0, limit)
  return interleave(picked, (e) => e.place.region)
}

/** Greedy interleave: keep priority order but avoid repeating a key back to back. */
export function interleave<T>(list: T[], key: (t: T) => string): T[] {
  const rest = [...list]
  const out: T[] = []
  while (rest.length) {
    const lastKey = out.length ? key(out[out.length - 1]) : null
    const idx = rest.findIndex((t) => key(t) !== lastKey)
    out.push(rest.splice(idx === -1 ? 0 : idx, 1)[0])
  }
  return out
}
