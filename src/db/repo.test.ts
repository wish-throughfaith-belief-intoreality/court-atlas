import 'fake-indexeddb/auto'
import { describe, expect, it } from 'vitest'
import { AtlasDB } from './db'
import { Repo } from './repo'

const day = (n: number) => new Date(Date.UTC(2026, 0, 1 + n, 15))

describe('Repo', () => {
  it('seeds, schedules, levels up, and round-trips an export', async () => {
    const repo = new Repo(new AtlasDB('t' + Math.random()))
    await repo.init()
    await repo.init() // idempotent
    expect(await repo.db.place.count()).toBe(12)

    const first = await repo.nextNewPlace()
    expect(first?.id).toBe('skills-learned')
    await repo.recordGuess(first!.id, 'A today, B later', false, day(0))
    await repo.startPlace(first!.id, day(0))
    expect(await repo.refreshLevel(first!.id, day(0))).toEqual([0, 1])

    // Locked: drill-types needs skills-learned at level 2.
    expect((await repo.unlockedSet()).has('drill-types')).toBe(false)

    for (const id of ['sl-1', 'sl-2', 'sl-3']) await repo.answer({ itemId: id, rung: 0, correct: true, latencyMs: 2000, now: day(0) })
    const q = await repo.warmup(day(2))
    expect(q.length).toBeGreaterThan(0)
    const r = await repo.answer({ itemId: 'sl-1', rung: 1, correct: true, latencyMs: 4000, now: day(2) })
    expect(r.after).toBe(2)
    expect((await repo.unlockedSet()).has('drill-types')).toBe(true)

    const glow = await repo.glow(first!.id, day(3))
    expect(glow).toBeGreaterThan(0)
    expect(glow).toBeLessThanOrEqual(1)

    const dump = await repo.exportAll()
    const repo2 = new Repo(new AtlasDB('t' + Math.random()))
    await repo2.importAll(JSON.parse(JSON.stringify(dump)))
    expect(await repo2.db.review_log.count()).toBe(4)
    expect((await repo2.levels()).get('skills-learned')).toBe(2)
  })

  it('caps the warm-up by the daily overdue allowance', async () => {
    const repo = new Repo(new AtlasDB('t' + Math.random()))
    await repo.init()
    await repo.saveSettings({ overdueCapPerDay: 2 })
    for (const p of ['skills-learned', 'footwork-stance', 'spacing-cutting']) await repo.startPlace(p, day(0))
    expect((await repo.warmup(day(1))).length).toBe(2)
    await repo.answer({ itemId: 'fs-1', rung: 0, correct: true, latencyMs: 1, now: day(1) })
    expect((await repo.warmup(day(1))).length).toBe(1)
  })
})
