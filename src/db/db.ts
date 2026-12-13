import Dexie, { type EntityTable } from 'dexie'
import type {
  Edge, FsrsCardRow, Guess, Item, MasteryRow, Place, PracticePlan, RepLog, ReviewLog, SessionLog, Settings,
} from '../core/types'

// Storage: IndexedDB through Dexie (Apache-2.0). The blueprint named
// sqlite-wasm on OPFS; IndexedDB was chosen for this first slice because it
// needs no cross-origin-isolation headers and works from any static host.
// The tables match the blueprint's data model, so a later move is a port of
// this file, not a redesign.

export class AtlasDB extends Dexie {
  place!: EntityTable<Place, 'id'>
  edge!: EntityTable<Edge, 'id'>
  item!: EntityTable<Item, 'id'>
  fsrs_card!: EntityTable<FsrsCardRow, 'itemId'>
  review_log!: EntityTable<ReviewLog, 'id'>
  rep_log!: EntityTable<RepLog, 'id'>
  mastery!: EntityTable<MasteryRow, 'placeId'>
  guess!: EntityTable<Guess, 'id'>
  practice_plan!: EntityTable<PracticePlan, 'id'>
  session_log!: EntityTable<SessionLog, 'id'>
  settings!: EntityTable<Settings, 'id'>
  meta!: EntityTable<{ key: string; value: unknown }, 'key'>

  constructor(name = 'court-atlas') {
    super(name)
    this.version(1).stores({
      place: 'id, region, spine',
      edge: '++id, from, to',
      item: 'id, placeId',
      fsrs_card: 'itemId, due',
      review_log: '++id, itemId, placeId, reviewedAt',
      rep_log: '++id, placeId, doneAt, planId',
      mastery: 'placeId',
      guess: '++id, placeId, madeAt',
      practice_plan: '++id, date',
      session_log: '++id, startedAt',
      settings: 'id',
      meta: 'key',
    })
  }
}

export const db = new AtlasDB()

export const TABLES = [
  'place', 'edge', 'item', 'fsrs_card', 'review_log', 'rep_log', 'mastery', 'guess', 'practice_plan', 'session_log', 'settings', 'meta',
] as const
