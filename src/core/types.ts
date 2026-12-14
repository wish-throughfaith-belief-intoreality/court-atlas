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
  moduleId: string
  rating: number
  correct: boolean
  latencyMs: number
  reviewedAt: string
  stabilityBefore: number
  stateBefore: number
}

export interface LessonDone {
  id?: number
  moduleId: string
  lesson: number
  doneAt: string
  /** Check-question results: question id -> correct. */
  checks: Record<string, boolean>
}

export interface TestAnswer {
  qid: string
  lesson: number
  correct: boolean
  given: string
}

export interface Attempt {
  id?: number
  moduleId: string
  startedAt: string
  finishedAt: string
  score: number
  total: number
  passed: boolean
  answers: TestAnswer[]
}

export interface CoachLog {
  id?: number
  moduleId: string
  doneAt: string
  note: string
}

export interface SessionLog {
  id?: number
  startedAt: string
  kind: 'lesson' | 'test' | 'review' | 'practice' | 'predict'
  moduleId?: string
}

export interface Settings {
  id: 'me'
  requestRetention: number
  reviewMax: number
  dailyCap: number
  weeklyTarget: number
  sound: boolean
  retestDays: number
  retakeHours: number
}

export const DEFAULT_SETTINGS: Settings = {
  id: 'me',
  requestRetention: 0.9,
  reviewMax: 12,
  dailyCap: 30,
  weeklyTarget: 4,
  sound: true,
  retestDays: 7,
  retakeHours: 24,
}
