import Dexie, { type EntityTable } from 'dexie'
import type { Attempt, CoachLog, FsrsCardRow, LessonDone, ReviewLog, SessionLog, Settings } from '../core/types'

// IndexedDB through Dexie (Apache-2.0). Course content lives in code
// (src/course/modules); the database holds only your progress.

export class AtlasDB extends Dexie {
  lesson_done!: EntityTable<LessonDone, 'id'>
  attempt!: EntityTable<Attempt, 'id'>
  coach_log!: EntityTable<CoachLog, 'id'>
  fsrs_card!: EntityTable<FsrsCardRow, 'itemId'>
  review_log!: EntityTable<ReviewLog, 'id'>
  session_log!: EntityTable<SessionLog, 'id'>
  settings!: EntityTable<Settings, 'id'>
  meta!: EntityTable<{ key: string; value: unknown }, 'key'>

  constructor(name = 'court-atlas-course') {
    super(name)
    this.version(1).stores({
      lesson_done: '++id, moduleId, [moduleId+lesson]',
      attempt: '++id, moduleId, finishedAt',
      coach_log: '++id, moduleId',
      fsrs_card: 'itemId, due',
      review_log: '++id, itemId, moduleId, reviewedAt',
      session_log: '++id, startedAt',
      settings: 'id',
      meta: 'key',
    })
  }
}

export const db = new AtlasDB()
export const TABLES = ['lesson_done', 'attempt', 'coach_log', 'fsrs_card', 'review_log', 'session_log', 'settings', 'meta'] as const
