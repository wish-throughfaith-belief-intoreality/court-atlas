import { createEmptyCard, fsrs, generatorParameters, type Card, type FSRS, type Grade } from 'ts-fsrs'
import { AtlasDB, TABLES } from './db'
import { DEFAULT_SETTINGS, type FsrsCardRow, type Settings, type TestAnswer } from '../core/types'
import { moduleLevel, scoreAttempt } from '../core/progress'
import { ratingFor } from '../core/rating'
import { startOfDay } from '../core/week'
import { MODULES, findQuestion, moduleById } from '../course'
import type { Module, Question } from '../course/types'
import type { Play } from '../board/model'

export function toRow(itemId: string, c: Card): FsrsCardRow {
  return {
    itemId, due: c.due.toISOString(), stability: c.stability, difficulty: c.difficulty, elapsed_days: c.elapsed_days,
    scheduled_days: c.scheduled_days, learning_steps: c.learning_steps, reps: c.reps, lapses: c.lapses, state: c.state,
    last_review: c.last_review?.toISOString(),
  }
}
export function fromRow(r: FsrsCardRow): Card {
  return {
    due: new Date(r.due), stability: r.stability, difficulty: r.difficulty, elapsed_days: r.elapsed_days,
    scheduled_days: r.scheduled_days, learning_steps: r.learning_steps, reps: r.reps, lapses: r.lapses, state: r.state,
    last_review: r.last_review ? new Date(r.last_review) : undefined,
  }
}
export const makeScheduler = (s: Settings): FSRS => fsrs(generatorParameters({ request_retention: s.requestRetention, enable_fuzz: true }))

export interface ReviewItem {
  q: Question
  m: Module
  card: FsrsCardRow
  retrievability: number
}

export class Repo {
  db: AtlasDB
  constructor(db: AtlasDB) {
    this.db = db
  }

  async init() {
    if (!(await this.db.settings.get('me'))) await this.db.settings.put(DEFAULT_SETTINGS)
  }

  async settings(): Promise<Settings> {
    return { ...DEFAULT_SETTINGS, ...((await this.db.settings.get('me')) ?? {}) }
  }
  async saveSettings(patch: Partial<Settings>) {
    await this.db.settings.put({ ...(await this.settings()), ...patch, id: 'me' })
  }

  async evidence(moduleId: string) {
    const [lessons, attempts, coach] = await Promise.all([
      this.db.lesson_done.where({ moduleId }).toArray(),
      this.db.attempt.where({ moduleId }).toArray(),
      this.db.coach_log.where({ moduleId }).toArray(),
    ])
    return { lessons, attempts, coach }
  }

  async levels(): Promise<Map<string, number>> {
    const s = await this.settings()
    const out = new Map<string, number>()
    for (const m of MODULES) out.set(m.id, moduleLevel(m, await this.evidence(m.id), s.retestDays))
    return out
  }

  private async addCards(ids: string[], now: Date) {
    for (const id of ids) if (!(await this.db.fsrs_card.get(id))) await this.db.fsrs_card.put(toRow(id, createEmptyCard(now)))
  }

  /** A lesson is done when its check questions are answered. Its checks join spaced review. */
  async completeLesson(moduleId: string, lesson: number, checks: Record<string, boolean>, now = new Date()) {
    const m = moduleById(moduleId)
    if (!m) throw new Error('unknown module')
    await this.db.lesson_done.add({ moduleId, lesson, doneAt: now.toISOString(), checks })
    await this.db.session_log.add({ startedAt: now.toISOString(), kind: 'lesson', moduleId })
    await this.addCards(m.lessons[lesson].check.map((q) => q.id), now)
  }

  /** Save a scored test. Every test question joins review; misses are due again soon. */
  async saveAttempt(moduleId: string, answers: TestAnswer[], startedAt: Date, now = new Date()) {
    const m = moduleById(moduleId)
    if (!m) throw new Error('unknown module')
    const { score, total, passed } = scoreAttempt(answers.map((a) => a.correct), m.passMark)
    const id = await this.db.attempt.add({ moduleId, startedAt: startedAt.toISOString(), finishedAt: now.toISOString(), score, total, passed, answers })
    await this.db.session_log.add({ startedAt: startedAt.toISOString(), kind: 'test', moduleId })
    const s = await this.settings()
    const sched = makeScheduler(s)
    for (const a of answers) {
      const row = (await this.db.fsrs_card.get(a.qid)) ?? toRow(a.qid, createEmptyCard(now))
      const { card } = sched.next(fromRow(row), now, ratingFor(a.correct) as Grade)
      await this.db.fsrs_card.put(toRow(a.qid, card))
    }
    return { id, score, total, passed }
  }

  /** Unscored practice: answered questions join spaced review with their rating; no attempt is stored. */
  async recordPractice(moduleId: string, answers: TestAnswer[], startedAt: Date, now = new Date()) {
    await this.db.session_log.add({ startedAt: startedAt.toISOString(), kind: 'practice', moduleId })
    const sched = makeScheduler(await this.settings())
    for (const a of answers) {
      const row = (await this.db.fsrs_card.get(a.qid)) ?? toRow(a.qid, createEmptyCard(now))
      const { card } = sched.next(fromRow(row), now, ratingFor(a.correct) as Grade)
      await this.db.fsrs_card.put(toRow(a.qid, card))
    }
  }

  async logCoach(moduleId: string, note: string, now = new Date()) {
    await this.db.coach_log.add({ moduleId, doneAt: now.toISOString(), note })
  }

  async reviewsToday(now = new Date()) {
    return this.db.review_log.where('reviewedAt').aboveOrEqual(startOfDay(now).toISOString()).count()
  }

  /** Due cards, weakest first, modules interleaved, within the session and daily caps. */
  async reviewQueue(now = new Date()): Promise<ReviewItem[]> {
    const s = await this.settings()
    const sched = makeScheduler(s)
    const cards = await this.db.fsrs_card.where('due').belowOrEqual(now.toISOString()).toArray()
    const items: ReviewItem[] = []
    for (const card of cards) {
      const f = findQuestion(card.itemId)
      if (!f) continue
      items.push({ ...f, card, retrievability: card.last_review ? sched.get_retrievability(fromRow(card), now, false) : 0 })
    }
    items.sort((a, b) => a.retrievability - b.retrievability)
    const limit = Math.max(0, Math.min(s.reviewMax, s.dailyCap - (await this.reviewsToday(now))))
    return interleave(items.slice(0, limit), (i) => i.m.id)
  }

  async answerReview(itemId: string, correct: boolean, latencyMs: number, easy = false, now = new Date()) {
    const s = await this.settings()
    const sched = makeScheduler(s)
    const f = findQuestion(itemId)
    if (!f) throw new Error('unknown question')
    const rating = ratingFor(correct, easy)
    await this.db.transaction('rw', [this.db.fsrs_card, this.db.review_log], async () => {
      const row = (await this.db.fsrs_card.get(itemId)) ?? toRow(itemId, createEmptyCard(now))
      const prev = fromRow(row)
      const { card } = sched.next(prev, now, rating as Grade)
      await this.db.fsrs_card.put(toRow(itemId, card))
      await this.db.review_log.add({ itemId, moduleId: f.m.id, rating, correct, latencyMs, reviewedAt: now.toISOString(), stabilityBefore: prev.stability, stateBefore: prev.state })
    })
    return rating
  }

  /* ---------------- Coach's Board ---------------- */

  async plays(): Promise<Play[]> {
    return (await this.db.play.orderBy('updatedAt').reverse().toArray())
  }
  async savePlay(p: Play): Promise<number> {
    const row = structuredClone(p)
    return (await this.db.play.put(row)) as number
  }
  async deletePlay(id: number) {
    await this.db.play.delete(id)
    const ids = await this.db.fsrs_card.where('itemId').startsWith(`predict:play-${id}:`).primaryKeys()
    await this.db.fsrs_card.bulkDelete(ids)
  }

  /** A "Predict the play" answer. The step joins its own spaced schedule (kept apart from course review). */
  async recordPredict(itemId: string, correct: boolean, now = new Date()) {
    const sched = makeScheduler(await this.settings())
    const row = (await this.db.fsrs_card.get(itemId)) ?? toRow(itemId, createEmptyCard(now))
    const { card } = sched.next(fromRow(row), now, ratingFor(correct) as Grade)
    await this.db.fsrs_card.put(toRow(itemId, card))
    if (!(await this.db.session_log.where('startedAt').aboveOrEqual(startOfDay(now).toISOString()).filter((x) => x.kind === 'predict').count()))
      await this.db.session_log.add({ startedAt: now.toISOString(), kind: 'predict' })
    return card
  }
  /** Predict steps due now, most overdue first. */
  async predictDue(now = new Date()): Promise<FsrsCardRow[]> {
    const rows = await this.db.fsrs_card.where('itemId').startsWith('predict:').toArray()
    return rows.filter((r) => r.due <= now.toISOString()).sort((a, b) => a.due.localeCompare(b.due))
  }
  async predictCards(): Promise<FsrsCardRow[]> {
    return this.db.fsrs_card.where('itemId').startsWith('predict:').toArray()
  }

  async exportAll() {
    const out: Record<string, unknown[]> = {}
    for (const t of TABLES) out[t] = await this.db.table(t).toArray()
    return { app: 'court-atlas', format: 2, exportedAt: new Date().toISOString(), tables: out }
  }

  async importAll(data: { app?: string; format?: number; tables?: Record<string, unknown[]> }) {
    if (data.app !== 'court-atlas' || data.format !== 2 || !data.tables) throw new Error('This file is not a Court Atlas course export.')
    await this.db.transaction('rw', TABLES.map((t) => this.db.table(t)), async () => {
      for (const t of TABLES) {
        await this.db.table(t).clear()
        const rows = data.tables![t]
        if (rows?.length) await this.db.table(t).bulkAdd(rows)
      }
    })
  }
}

export function interleave<T>(list: T[], key: (t: T) => string): T[] {
  const rest = [...list]
  const out: T[] = []
  while (rest.length) {
    const last = out.length ? key(out[out.length - 1]) : null
    const i = rest.findIndex((t) => key(t) !== last)
    out.push(rest.splice(i === -1 ? 0 : i, 1)[0])
  }
  return out
}
