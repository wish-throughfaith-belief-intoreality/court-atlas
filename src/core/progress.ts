import type { Attempt, CoachLog, LessonDone } from './types'
import type { Module } from '../course/types'

export const LEVELS = ['Not started', 'Studied', 'Passed', 'Fluent', 'Applied', 'Taught'] as const

export interface ModuleEvidence {
  lessons: LessonDone[]
  attempts: Attempt[]
  coach: CoachLog[]
}

/**
 * Module level, a pure function of your logs.
 * 1 Studied: every lesson done. 2 Passed: a test at or above the pass mark.
 * 3 Fluent: another passing attempt at least `retestDays` after the first pass.
 * 4 Applied: fluent plus a logged Coach it task. (5 Taught arrives with the tutor.)
 */
export function moduleLevel(m: Module, e: ModuleEvidence, retestDays = 7): number {
  const done = new Set(e.lessons.map((l) => l.lesson))
  const studied = m.lessons.every((_, i) => done.has(i))
  const passes = e.attempts.filter((a) => a.passed).sort((a, b) => a.finishedAt.localeCompare(b.finishedAt))
  if (!passes.length) return studied ? 1 : 0
  const first = Date.parse(passes[0].finishedAt)
  const fluent = passes.some((p) => Date.parse(p.finishedAt) - first >= retestDays * 86400_000)
  if (!fluent) return 2
  return e.coach.length > 0 ? 4 : 3
}

export function scoreAttempt(correct: boolean[], passMark: number) {
  const score = correct.filter(Boolean).length
  const total = correct.length
  return { score, total, passed: total > 0 && score / total >= passMark - 1e-9 }
}

/** When the next test attempt is allowed, or null if now. */
export function nextAttemptAt(attempts: Attempt[], retakeHours: number, retestDays: number, now = new Date()): Date | null {
  if (!attempts.length) return null
  const last = [...attempts].sort((a, b) => a.finishedAt.localeCompare(b.finishedAt)).at(-1)!
  const wait = last.passed ? retestDays * 86400_000 : retakeHours * 3600_000
  const at = new Date(Date.parse(last.finishedAt) + wait)
  return at > now ? at : null
}

export function isOpen(m: Module, levels: Map<string, number>) {
  return m.prereqs.every((p) => (levels.get(p) ?? 0) >= 2)
}

/** Missed questions grouped by lesson, for the results screen. */
export function missedByLesson(a: Attempt): Map<number, number> {
  const out = new Map<number, number>()
  for (const x of a.answers) if (!x.correct) out.set(x.lesson, (out.get(x.lesson) ?? 0) + 1)
  return out
}

/** Fisher-Yates with an injectable random source (tests). */
export function shuffle<T>(xs: T[], rnd = Math.random): T[] {
  const a = [...xs]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}
