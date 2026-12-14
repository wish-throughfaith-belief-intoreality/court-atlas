import type { Module, Question, RegionId, Tier } from './types'
import { m01 } from './modules/m01-footwork'
import { m02 } from './modules/m02-learning'
import { m03 } from './modules/m03-defense-basics'
import { m04 } from './modules/m04-shooting'
import { m05 } from './modules/m05-handling'
import { m06 } from './modules/m06-passing'
import { m07 } from './modules/m07-spacing'
import { m08 } from './modules/m08-pnr'
import { m09 } from './modules/m09-drill-types'
import { m10 } from './modules/m10-practice'
import { m11 } from './modules/m11-offensive-systems'
import { m12 } from './modules/m12-named-sets'
import { m13 } from './modules/m13-defensive-systems'
import { m14 } from './modules/m14-elevator'
import { m15 } from './modules/m15-inbounds'
import { m16 } from './modules/m16-rebounding'
import { m17 } from './modules/m17-college-offense'
import * as ex from './deepen/expert'
import * as d1 from './deepen/batch1'
import * as d2 from './deepen/batch2'
import * as d3 from './deepen/batch3'
import { DATA } from './deepen/data'
import { DATA_Q } from './deepen/batch4'

// Deeper practice banks and extra test-pool questions.
m01.practice = d1.p01; m01.test.push(...d1.t01)
m02.practice = d1.p02; m02.test.push(...d1.t02)
m03.practice = d1.p03; m03.test.push(...d1.t03)
m04.practice = d1.p04; m04.test.push(...d1.t04)
m05.practice = d1.p05; m05.test.push(...d1.t05)
m06.practice = d2.p06; m06.test.push(...d2.t06)
m07.practice = d2.p07; m07.test.push(...d2.t07)
m08.practice = d2.p08; m08.test.push(...d2.t08)
m09.practice = d2.p09; m09.test.push(...d2.t09)
m10.practice = d2.p10; m10.test.push(...d2.t10)
m11.practice = d3.p11; m11.test.push(...d3.t11)
m12.practice = d3.p12; m12.test.push(...d3.t12)
m13.practice = d3.p13; m13.test.push(...d3.t13)
m14.practice = d3.p14; m14.test.push(...d3.t14)
m15.practice = d3.p15; m15.test.push(...d3.t15)

// Expert lessons: shooting biomechanics (Module 4) and the weak-hand defence (Module 13).
m04.lessons.push(ex.SHOT_LESSON); m04.sources.push(...ex.SHOT_SOURCES); m04.test.push(...ex.SHOT_TEST); m04.practice!.push(...ex.SHOT_PRACTICE)
m13.lessons.push(ex.WEAK_LESSON); m13.sources.push(...ex.WEAK_SOURCES); m13.test.push(...ex.WEAK_TEST); m13.practice!.push(...ex.WEAK_PRACTICE)

// "By the numbers" tables: add their sources to the module and attach each table to its lesson.
for (const d of DATA) {
  const m = [m01, m02, m03, m04, m05, m06, m07, m08, m09, m10, m11, m12, m13, m14, m15].find((x) => x.id === d.module)
  if (!m) throw new Error('DATA names unknown module ' + d.module)
  for (const src of d.sources) if (!m.sources.some((x) => x.id === src.id)) m.sources.push(src)
  for (const b of d.blocks) (m.lessons[b.lesson].data ??= []).push(b.block)
  const q = DATA_Q[d.module]
  if (q) { (m.practice ??= []).push(...q.practice); m.test.push(...q.test) }
}

/** Every written module. Add new modules here. */
export const MODULES: Module[] = [m01, m02, m03, m04, m05, m06, m07, m08, m09, m10, m11, m12, m13, m14, m15, m16, m17].sort((a, b) => a.number - b.number)

/** The course plan: modules still being written from sources. */
const PLAN: { id: string; title: string; region: RegionId; tier: Tier }[] = [
  { id: 'learning', title: 'How players learn skills', region: 'learning', tier: 'basics' },
  { id: 'shooting', title: 'Shooting form and its mechanics', region: 'fundamentals', tier: 'basics' },
  { id: 'handling', title: 'Ball handling and finishing', region: 'fundamentals', tier: 'basics' },
  { id: 'passing', title: 'Passing and catching', region: 'fundamentals', tier: 'basics' },
  { id: 'defense-basics', title: 'On-ball and help-side defense', region: 'defense', tier: 'basics' },
  { id: 'spacing', title: 'Spacing and cutting', region: 'offense', tier: 'basics' },
  { id: 'rebounding', title: 'Rebounding: where misses go and how to win them', region: 'fundamentals', tier: 'basics' },
  { id: 'pnr', title: 'The pick-and-roll, read from both sides', region: 'offense', tier: 'basics' },
  { id: 'drill-types', title: 'Drill types and when each fits', region: 'drills', tier: 'basics' },
  { id: 'practice', title: 'Building a practice', region: 'drills', tier: 'basics' },
  { id: 'feedback', title: 'Feedback and communication with teenagers', region: 'craft', tier: 'basics' },
  { id: 'landing', title: 'Landing mechanics and injury-risk basics', region: 'biomechanics', tier: 'basics' },
  { id: 'film', title: 'Film study: your own team', region: 'craft', tier: 'basics' },
  { id: 'shell', title: 'Man-to-man shell and rotations', region: 'defense', tier: 'building' },
  { id: 'coverages', title: 'Ball-screen coverages', region: 'defense', tier: 'building' },
  { id: 'no-middle', title: 'No-middle defense', region: 'defense', tier: 'building' },
  { id: 'zones', title: 'Zone defense: 2-3, 1-3-1 and box-and-1', region: 'defense', tier: 'building' },
  { id: 'zone-offense', title: 'Attacking zones', region: 'offense', tier: 'building' },
  { id: 'systems-offense', title: 'Offensive systems: motion, Princeton, flex, triangle', region: 'offense', tier: 'building' },
  { id: 'named-sets', title: 'Named sets: Horns, Spain, Chicago, Floppy', region: 'offense', tier: 'building' },
  { id: 'systems-defense', title: 'Defensive systems: pack line, no-middle, zones', region: 'defense', tier: 'building' },
  { id: 'elevator', title: 'Elevator screen plays', region: 'offense', tier: 'building' },
  { id: 'blob-slob', title: 'Out-of-bounds plays (BLOB and SLOB)', region: 'offense', tier: 'building' },
  { id: 'college-offense', title: 'College offence: UConn, Virginia and Kansas', region: 'offense', tier: 'building' },
  { id: 'transition', title: 'Transition offense and defense', region: 'offense', tier: 'building' },
  { id: 'press', title: 'Presses and press breaks', region: 'defense', tier: 'building' },
  { id: 'system', title: 'Choosing a system for your players', region: 'craft', tier: 'complex' },
  { id: 'scouting', title: 'Scouting and game preparation', region: 'craft', tier: 'complex' },
  { id: 'late-game', title: 'Game management and late-game situations', region: 'craft', tier: 'complex' },
  { id: 'season', title: 'Planning a season of skill development', region: 'drills', tier: 'complex' },
]
export const PLANNED = PLAN.filter((p) => !MODULES.some((m) => m.id === p.id))

export const moduleById = (id: string) => MODULES.find((m) => m.id === id)

export function allQuestions(m: Module): Question[] {
  return [...m.lessons.flatMap((l) => l.check), ...m.test, ...(m.practice ?? [])]
}

export function findQuestion(id: string): { q: Question; m: Module } | undefined {
  for (const m of MODULES) {
    const q = allQuestions(m).find((x) => x.id === id)
    if (q) return { q, m }
  }
}

/** Size of one test attempt. */
export const testSize = (m: Module) => Math.min(m.testSize ?? 12, m.test.length)

/** Draw an attempt from the pool: one question per lesson first, then fill at random. */
export function drawTest(m: Module, rand = Math.random): Question[] {
  const pool = [...m.test].sort(() => rand() - 0.5)
  const picked: Question[] = []
  for (let l = 0; l < m.lessons.length; l++) {
    const q = pool.find((x) => x.lesson === l && !picked.includes(x))
    if (q) picked.push(q)
  }
  for (const q of pool) if (picked.length < testSize(m) && !picked.includes(q)) picked.push(q)
  return picked.slice(0, testSize(m)).sort(() => rand() - 0.5)
}
