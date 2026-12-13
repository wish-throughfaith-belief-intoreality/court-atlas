import { createEmptyCard, fsrs, generatorParameters, type Card, type FSRS } from 'ts-fsrs'
import { AtlasDB, TABLES } from './db'
import { SEED_EDGES, SEED_ITEMS, SEED_PLACES, SEED_VERSION } from './seed'
import { DEFAULT_SETTINGS, type FsrsCardRow, type Settings } from '../core/types'
import { glowFor, isUnlocked, levelFor } from '../core/mastery'
import { ratingFor } from '../core/rating'
import { buildWarmup, type QueueEntry } from '../core/queue'
import { startOfDay } from '../core/week'

// --- card <-> row -----------------------------------------------------------

export function toRow(itemId: string, c: Card): FsrsCardRow {
  return {
    itemId,
    due: c.due.toISOString(),
    stability: c.stability,
    difficulty: c.difficulty,
    elapsed_days: c.elapsed_days,
    scheduled_days: c.scheduled_days,
    learning_steps: c.learning_steps,
    reps: c.reps,
    lapses: c.lapses,
    state: c.state,
    last_review: c.last_review?.toISOString(),
  }
}

export function fromRow(r: FsrsCardRow): Card {
  return {
    due: new Date(r.due),
    stability: r.stability,
    difficulty: r.difficulty,
    elapsed_days: r.elapsed_days,
    scheduled_days: r.scheduled_days,
    learning_steps: r.learning_steps,
    reps: r.reps,
    lapses: r.lapses,
    state: r.state,
    last_review: r.last_review ? new Date(r.last_review) : undefined,
  }
}

export function makeScheduler(s: Settings): FSRS {
  return fsrs(generatorParameters({ request_retention: s.requestRetention, enable_fuzz: true, ...(s.fsrsParams ? { w: s.fsrsParams } : {}) }))
}

// --- repository ---------------------------------------------------------------

export class Repo {
  db: AtlasDB
  constructor(db: AtlasDB) {
    this.db = db
  }

  async init() {
    const seeded = await this.db.meta.get('seedVersion')
    if (!seeded) {
      await this.db.transaction('rw', [this.db.place, this.db.item, this.db.edge, this.db.settings, this.db.meta], async () => {
        await this.db.place.bulkPut(SEED_PLACES)
        await this.db.item.bulkPut(SEED_ITEMS)
        await this.db.edge.bulkAdd(SEED_EDGES.map((e) => ({ ...e })))
        if (!(await this.db.settings.get('me'))) await this.db.settings.put(DEFAULT_SETTINGS)
        await this.db.meta.put({ key: 'seedVersion', value: SEED_VERSION })
      })
    }
  }

  async settings(): Promise<Settings> {
    return { ...DEFAULT_SETTINGS, ...((await this.db.settings.get('me')) ?? {}) }
  }

  async saveSettings(patch: Partial<Settings>) {
    await this.db.settings.put({ ...(await this.settings()), ...patch, id: 'me' })
  }

  /** Stored levels, so levels never drop. */
  async levels(): Promise<Map<string, number>> {
    const rows = await this.db.mastery.toArray()
    return new Map(rows.map((r) => [r.placeId, r.level]))
  }

  /** Recompute a place's level; keep the max of stored and computed. Returns [before, after]. */
  async refreshLevel(placeId: string, now = new Date()): Promise<[number, number]> {
    const [items, reviews, reps, guesses, stored] = await Promise.all([
      this.db.item.where({ placeId }).toArray(),
      this.db.review_log.where({ placeId }).toArray(),
      this.db.rep_log.where({ placeId }).toArray(),
      this.db.guess.where({ placeId }).toArray(),
      this.db.mastery.get(placeId),
    ])
    const cards = (await this.db.fsrs_card.bulkGet(items.map((i) => i.id))).filter((c): c is FsrsCardRow => !!c)
    const computed = levelFor({ items, cards, reviews, reps, guesses })
    const before = stored?.level ?? 0
    const after = Math.max(before, computed)
    if (after !== before) await this.db.mastery.put({ placeId, level: after, reachedAt: now.toISOString() })
    return [before, after]
  }

  async unlockedSet(): Promise<Set<string>> {
    const [places, edges, levels] = await Promise.all([this.db.place.toArray(), this.db.edge.toArray(), this.levels()])
    return new Set(places.filter((p) => isUnlocked(p.id, edges, levels)).map((p) => p.id))
  }

  /** Reviews done since local midnight (for the daily overdue cap). */
  async reviewsToday(now = new Date()): Promise<number> {
    return this.db.review_log.where('reviewedAt').aboveOrEqual(startOfDay(now).toISOString()).count()
  }

  async warmup(now = new Date(), maxOverride?: number): Promise<QueueEntry[]> {
    const s = await this.settings()
    const sched = makeScheduler(s)
    const [cards, items, places] = await Promise.all([this.db.fsrs_card.toArray(), this.db.item.toArray(), this.db.place.toArray()])
    const itemById = new Map(items.map((i) => [i.id, i]))
    const placeById = new Map(places.map((p) => [p.id, p]))
    const entries: QueueEntry[] = []
    for (const card of cards) {
      const item = itemById.get(card.itemId)
      const place = item && placeById.get(item.placeId)
      if (!item || !place) continue
      entries.push({ card, item, place, retrievability: sched.get_retrievability(fromRow(card), now, false) })
    }
    const remaining = s.overdueCapPerDay - (await this.reviewsToday(now))
    return buildWarmup(entries, now, { max: maxOverride ?? s.warmupMax, remainingToday: remaining })
  }

  /** Next place to explore: first unlocked, not yet started place in Spine order. */
  async nextNewPlace() {
    const [places, unlocked, cards] = await Promise.all([this.db.place.orderBy('spine').toArray(), this.unlockedSet(), this.db.fsrs_card.toArray()])
    const items = await this.db.item.toArray()
    const started = new Set(items.filter((i) => cards.some((c) => c.itemId === i.id)).map((i) => i.placeId))
    return places.find((p) => unlocked.has(p.id) && !started.has(p.id))
  }

  /** Begin a place: create scheduler cards for its cue cards. */
  async startPlace(placeId: string, now = new Date()) {
    const items = await this.db.item.where({ placeId }).toArray()
    for (const it of items) {
      if (it.type !== 'cue_card' && it.type !== 'clip') continue
      if (!(await this.db.fsrs_card.get(it.id))) await this.db.fsrs_card.put(toRow(it.id, createEmptyCard(now)))
    }
  }

  async recordGuess(placeId: string, text: string, scouted: boolean, now = new Date()) {
    return this.db.guess.add({ placeId, text, wasCorrect: null, scouted, madeAt: now.toISOString() })
  }

  async markGuess(id: number, wasCorrect: boolean) {
    await this.db.guess.update(id, { wasCorrect })
  }

  /** Grade one answer: hint rung + self-judged correctness -> FSRS, logged in one transaction. */
  async answer(opts: { itemId: string; rung: number; correct: boolean; easy?: boolean; latencyMs: number; guessedFirst?: boolean; now?: Date }) {
    const now = opts.now ?? new Date()
    const s = await this.settings()
    const sched = makeScheduler(s)
    const rating = ratingFor(opts.rung, opts.correct, opts.easy)
    const item = await this.db.item.get(opts.itemId)
    if (!item) throw new Error('unknown item')
    await this.db.transaction('rw', [this.db.fsrs_card, this.db.review_log], async () => {
      const row = (await this.db.fsrs_card.get(opts.itemId)) ?? toRow(opts.itemId, createEmptyCard(now))
      const prev = fromRow(row)
      const { card } = sched.next(prev, now, rating as Parameters<FSRS['next']>[2])
      await this.db.fsrs_card.put(toRow(opts.itemId, card))
      await this.db.review_log.add({
        itemId: opts.itemId, placeId: item.placeId, rating, hintRung: opts.rung, guessedFirst: !!opts.guessedFirst,
        latencyMs: opts.latencyMs, reviewedAt: now.toISOString(), stabilityBefore: prev.stability, stateBefore: prev.state,
      })
    })
    const [before, after] = await this.refreshLevel(item.placeId, now)
    return { rating, before, after, placeId: item.placeId }
  }

  async glow(placeId: string, now = new Date()): Promise<number | null> {
    const s = await this.settings()
    const sched = makeScheduler(s)
    const items = await this.db.item.where({ placeId }).toArray()
    const cards = (await this.db.fsrs_card.bulkGet(items.map((i) => i.id))).filter((c): c is FsrsCardRow => !!c && !!c.last_review)
    return glowFor(cards.map((c) => sched.get_retrievability(fromRow(c), now, false)))
  }

  /** Mark a plan as run: one plan_run rep per place in it, then refresh levels. */
  async runPlan(planId: number, note: string, now = new Date()) {
    const plan = await this.db.practice_plan.get(planId)
    if (!plan) return
    await this.db.practice_plan.update(planId, { status: 'run', runNote: note, runAt: now.toISOString() })
    const placeIds = [...new Set(plan.segments.map((s) => s.placeId).filter(Boolean))]
    for (const placeId of placeIds) {
      await this.db.rep_log.add({ placeId, kind: 'plan_run', doneAt: now.toISOString(), note, planId })
      await this.refreshLevel(placeId, now)
    }
  }

  // --- export / import ----------------------------------------------------------

  async exportAll() {
    const out: Record<string, unknown[]> = {}
    for (const t of TABLES) out[t] = await this.db.table(t).toArray()
    return { app: 'court-atlas', format: 1, exportedAt: new Date().toISOString(), tables: out }
  }

  async importAll(data: { app?: string; tables?: Record<string, unknown[]> }) {
    if (data.app !== 'court-atlas' || !data.tables) throw new Error('This file is not a Court Atlas export.')
    await this.db.transaction('rw', TABLES.map((t) => this.db.table(t)), async () => {
      for (const t of TABLES) {
        await this.db.table(t).clear()
        const rows = data.tables![t]
        if (rows?.length) await this.db.table(t).bulkAdd(rows)
      }
    })
  }
}
