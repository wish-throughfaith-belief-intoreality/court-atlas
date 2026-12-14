import 'fake-indexeddb/auto'
import { describe, expect, it } from 'vitest'
import { isOpen, moduleLevel, nextAttemptAt, scoreAttempt, shuffle } from './progress'
import { MODULES } from '../course'
import { AtlasDB } from '../db/db'
import { Repo } from '../db/repo'
import type { Attempt } from './types'

const m = MODULES[0]
const day = (n: number) => new Date(Date.UTC(2026, 0, 1 + n, 15))
const att = (n: number, passed: boolean): Attempt => ({ moduleId: m.id, startedAt: day(n).toISOString(), finishedAt: day(n).toISOString(), score: 0, total: 12, passed, answers: [] })

describe('progress rules', () => {
  it('scores against the pass mark', () => {
    expect(scoreAttempt(Array(12).fill(true).map((_, i) => i < 10), 0.8).passed).toBe(true)
    expect(scoreAttempt(Array(12).fill(true).map((_, i) => i < 9), 0.8).passed).toBe(false)
    expect(scoreAttempt(Array(10).fill(true).map((_, i) => i < 8), 0.8).passed).toBe(true)
  })
  it('levels up through studied, passed, fluent, applied', () => {
    const lessons = m.lessons.map((_, i) => ({ moduleId: m.id, lesson: i, doneAt: '', checks: {} }))
    expect(moduleLevel(m, { lessons: [], attempts: [], coach: [] })).toBe(0)
    expect(moduleLevel(m, { lessons, attempts: [], coach: [] })).toBe(1)
    expect(moduleLevel(m, { lessons, attempts: [att(0, false), att(1, true)], coach: [] })).toBe(2)
    expect(moduleLevel(m, { lessons, attempts: [att(1, true), att(5, true)], coach: [] })).toBe(2)
    expect(moduleLevel(m, { lessons, attempts: [att(1, true), att(8, true)], coach: [] })).toBe(3)
    expect(moduleLevel(m, { lessons, attempts: [att(1, true), att(8, true)], coach: [{ moduleId: m.id, doneAt: '', note: 'x' }] })).toBe(4)
  })
  it('waits 24h after a fail and 7 days after a pass', () => {
    expect(nextAttemptAt([], 24, 7, day(0))).toBeNull()
    expect(nextAttemptAt([att(0, false)], 24, 7, day(0))?.toISOString()).toBe(day(1).toISOString())
    expect(nextAttemptAt([att(0, false)], 24, 7, day(2))).toBeNull()
    expect(nextAttemptAt([att(0, true)], 24, 7, day(3))?.toISOString()).toBe(day(7).toISOString())
  })
  it('opens modules when prerequisites are passed', () => {
    const x = { ...m, prereqs: ['a'] }
    expect(isOpen(x, new Map([['a', 1]]))).toBe(false)
    expect(isOpen(x, new Map([['a', 2]]))).toBe(true)
  })
  it('shuffles without losing items', () => {
    expect(shuffle([1, 2, 3, 4]).sort()).toEqual([1, 2, 3, 4])
  })
})

describe('Repo', () => {
  it('runs a module end to end and round-trips an export', async () => {
    const repo = new Repo(new AtlasDB('t' + Math.random()))
    await repo.init()
    for (let i = 0; i < m.lessons.length; i++) await repo.completeLesson(m.id, i, {}, day(0))
    expect((await repo.levels()).get(m.id)).toBe(1)
    const checkCount = m.lessons.reduce((a, l) => a + l.check.length, 0)
    expect(await repo.db.fsrs_card.count()).toBe(checkCount)
    expect((await repo.reviewQueue(day(0))).length).toBe(Math.min(checkCount, 12))

    const drawn = m.test.slice(0, 12)
    const answers = drawn.map((q, i) => ({ qid: q.id, lesson: q.lesson, correct: i !== 0, given: '' }))
    const r = await repo.saveAttempt(m.id, answers, day(1), day(1))
    expect(r).toMatchObject({ score: 11, total: 12, passed: true })
    expect((await repo.levels()).get(m.id)).toBe(2)
    expect(await repo.db.fsrs_card.count()).toBe(checkCount + drawn.length)

    await repo.answerReview('t1-1', true, 2000, false, day(1))
    expect(await repo.db.review_log.count()).toBe(1)

    const dump = JSON.parse(JSON.stringify(await repo.exportAll()))
    const repo2 = new Repo(new AtlasDB('t' + Math.random()))
    await repo2.importAll(dump)
    expect((await repo2.levels()).get(m.id)).toBe(2)
  })
})
