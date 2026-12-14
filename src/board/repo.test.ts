import 'fake-indexeddb/auto'
import { describe, expect, it } from 'vitest'
import { AtlasDB } from '../db/db'
import { Repo } from '../db/repo'
import { blankPlay, predictId } from './model'

describe('board storage', () => {
  it('saves, lists and deletes plays, with their prediction schedule', async () => {
    const repo = new Repo(new AtlasDB('board-test-' + Math.random()))
    await repo.init()
    const id = await repo.savePlay(blankPlay('Horns twist'))
    expect((await repo.plays()).map((p) => p.name)).toEqual(['Horns twist'])
    const now = new Date('2026-12-14T12:00:00Z')
    await repo.recordPredict(predictId('play-' + id, 0), false, now)
    await repo.recordPredict(predictId('set-horns', 1), true, now)
    expect((await repo.predictCards()).length).toBe(2)
    // a miss comes back sooner than a hit
    const later = new Date(now.getTime() + 5 * 60 * 1000)
    expect((await repo.predictDue(later)).map((r) => r.itemId)).toEqual([predictId('play-' + id, 0)])
    // predictions never leak into course review
    expect(await repo.reviewQueue(new Date('2027-06-01'))).toEqual([])
    await repo.deletePlay(id)
    expect(await repo.plays()).toEqual([])
    expect((await repo.predictCards()).map((r) => r.itemId)).toEqual([predictId('set-horns', 1)])
  })
})
