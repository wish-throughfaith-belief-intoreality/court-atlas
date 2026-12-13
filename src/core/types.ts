// Shared data model. Mirrors the blueprint's tables (place, edge, item,
// fsrs_card, review_log, rep_log, mastery, guess, practice_plan, settings).

export type RegionId =
  | 'fundamentals'
  | 'biomechanics'
  | 'learning'
  | 'offense'
  | 'defense'
  | 'drills'
  | 'craft'

export type EvidenceLabel = 'evidence' | 'convention' | 'contested'

export interface Place {
  id: string
  region: RegionId
  title: string
  kind: 'concept' | 'skill' | 'decision'
  tier: 'basics' | 'building' | 'complex'
  /** Position on the Spine (1-12), if the place is a Spine stop. */
  spine?: number
  summary: string
  evidence: EvidenceLabel
  /** Plain-language note on where the claim comes from. */
  sourceNote?: string
  /** The guess-first question that opens the place. */
  guessPrompt: string
  guessAnswer: string
  /** The short teaching steps shown after the guess (2 to 4 sentences each). */
  teach: string[]
  acceptedAt: string
}

export interface Edge {
  id?: number
  from: string // prerequisite
  to: string // place that needs it
}

export interface Item {
  id: string
  placeId: string
  type: 'cue_card' | 'clip' | 'drill' | 'plan_task' | 'teach_back'
  prompt: string
  answer: string
  /** Hint ladder rungs 1 to 3. Rung 4 is always the full answer. */
  hints: [string, string, string]
  cues?: string[]
}

/** ts-fsrs Card fields, stored with dates as ISO strings for export. */
export interface FsrsCardRow {
  itemId: string
  due: string
  stability: number
  difficulty: number
  elapsed_days: number
  scheduled_days: number
  learning_steps: number
  reps: number
  lapses: number
  state: number
  last_review?: string
}

export interface ReviewLog {
  id?: number
  itemId: string
  placeId: string
  rating: number // ts-fsrs Rating: 1 Again, 2 Hard, 3 Good, 4 Easy
  hintRung: number // 0 to 4
  guessedFirst: boolean
  latencyMs: number
  reviewedAt: string
  /** Stability before this review, for later analysis. */
  stabilityBefore: number
  stateBefore: number
}

export interface RepLog {
  id?: number
  placeId: string
  kind: 'drill' | 'film' | 'plan_run'
  doneAt: string
  attempts?: number
  makes?: number
  note?: string
  planId?: number
}

export interface MasteryRow {
  placeId: string
  level: number
  reachedAt: string
}

export interface Guess {
  id?: number
  placeId: string
  text: string
  wasCorrect: boolean | null
  scouted: boolean
  madeAt: string
}

export type DrillType = 'blocked' | 'random' | 'small_sided' | 'constraints' | 'competitive'

export interface PlanSegment {
  placeId: string
  minutes: number
  drill: string
  drillType: DrillType
  cues: string
}

export interface PracticePlan {
  id?: number
  date: string // YYYY-MM-DD
  goal: string
  segments: PlanSegment[]
  status: 'draft' | 'run'
  runNote?: string
  runAt?: string
}

export interface SessionLog {
  id?: number
  startedAt: string
  mode: 'full' | 'two_minute'
  reviews: number
  newPlace?: string
}

export interface Settings {
  id: 'me'
  requestRetention: number
  newPerSession: number
  warmupMin: number
  warmupMax: number
  overdueCapPerDay: number
  weeklyTarget: number
  sound: boolean
  twoMinuteDefault: boolean
  fsrsParams?: number[]
}

export const DEFAULT_SETTINGS: Settings = {
  id: 'me',
  requestRetention: 0.9,
  newPerSession: 1,
  warmupMin: 3,
  warmupMax: 8,
  overdueCapPerDay: 20,
  weeklyTarget: 4,
  sound: true,
  twoMinuteDefault: false,
}
