import { describe, expect, it } from 'vitest'
import { MODULES, allQuestions, drawTest, testSize } from '.'

// Guards every module file: broken references fail the build, not the learner.
describe('course content', () => {
  const ids = new Set<string>()
  for (const m of MODULES) {
    describe(m.title, () => {
      const src = new Set(m.sources.map((s) => s.id))
      it('has data tables with sourced, well-formed rows', () => {
        for (const l of m.lessons) for (const d of l.data ?? []) {
          expect(d.sources.length).toBeGreaterThan(0)
          for (const s of d.sources) expect(src.has(s), `${d.title}: ${s}`).toBe(true)
          for (const r of d.rows) expect(r.length, d.title).toBe(d.columns.length)
          expect(d.takeaways.length).toBeGreaterThan(0)
        }
      })
      it('draws a test that covers every lesson at the right size', () => {
        for (let k = 0; k < 20; k++) {
          const t = drawTest(m)
          expect(t.length).toBe(testSize(m))
          expect(new Set(t.map((q) => q.id)).size).toBe(t.length)
          for (let i = 0; i < m.lessons.length; i++) expect(t.some((q) => q.lesson === i)).toBe(true)
        }
      })
      it('has sources with https links and opened dates', () => {
        expect(m.sources.length).toBeGreaterThan(0)
        for (const s of m.sources) {
          expect(s.url).toMatch(/^https:\/\//)
          expect(s.opened).toMatch(/^\d{4}-\d{2}-\d{2}$/)
        }
      })
      it('only cites its own sources', () => {
        for (const l of m.lessons) {
          for (const r of l.read) expect(src.has(r.source), r.source).toBe(true)
          for (const i of l.ideas) for (const s of i.sources) expect(src.has(s), s).toBe(true)
        }
        for (const q of allQuestions(m)) for (const s of q.sources ?? []) expect(src.has(s), s).toBe(true)
      })
      it('has valid questions', () => {
        for (const q of allQuestions(m)) {
          expect(ids.has(q.id), `duplicate id ${q.id}`).toBe(false)
          ids.add(q.id)
          expect(q.lesson).toBeGreaterThanOrEqual(0)
          expect(q.lesson).toBeLessThan(m.lessons.length)
          if (q.kind === 'mc') {
            expect(q.answer).toBeGreaterThanOrEqual(0)
            expect(q.answer).toBeLessThan(q.options.length)
          }
        }
      })
      it('tests every lesson', () => {
        const tested = new Set(m.test.map((q) => q.lesson))
        m.lessons.forEach((_, i) => expect(tested.has(i), `lesson ${i + 1} untested`).toBe(true))
      })
      it('has prerequisites that exist', () => {
        for (const p of m.prereqs) expect(MODULES.some((x) => x.id === p)).toBe(true)
      })
    })
  }
})
