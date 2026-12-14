import { useEffect, useMemo, useRef, useState } from 'react'
import { drawTest, moduleById } from '../course'
import type { TestAnswer } from '../core/types'
import { shuffle } from '../core/progress'
import { useRepo } from './context'
import { QuestionCard } from './Question'
import { chime, swish } from './spark'

export function TestRunner({ moduleId, sound, onExit, onLesson, practice }: { moduleId: string; sound: boolean; onExit: () => void; onLesson: (i: number) => void; practice?: boolean }) {
  const repo = useRepo()
  const m = moduleById(moduleId)!
  const qs = useMemo(() => (practice ? shuffle(m.practice ?? []) : drawTest(m)), [m, practice])
  const [i, setI] = useState(0)
  const [answers, setAnswers] = useState<TestAnswer[]>([])
  const [result, setResult] = useState<{ score: number; total: number; passed: boolean } | null>(null)
  const started = useRef(new Date())

  useEffect(() => { if (result?.passed && sound) { swish(); setTimeout(chime, 300) } }, [result, sound])

  if (result) {
    const missed = new Map<number, number>()
    answers.filter((a) => !a.correct).forEach((a) => missed.set(a.lesson, (missed.get(a.lesson) ?? 0) + 1))
    return (
      <div className={`card moment ${result.passed ? 'passed' : ''}`}>
        <p className="eyebrow">Module {m.number} {practice ? 'practice' : 'test'}</p>
        <h1>{practice ? 'Practice done' : result.passed ? 'Passed' : 'Not yet'}: {result.score} / {result.total}</h1>
        <p className="lead">{practice
          ? 'Practice is not scored toward your level. Every question you answered is now in your spaced review, and the misses come back first.'
          : result.passed
          ? 'The next modules that depend on this one are open. Take the retest after a week to mark it Fluent.'
          : `You need ${Math.ceil(result.total * m.passMark)}. The questions you missed point to the lessons below; you can retake after a day.`}</p>
        {missed.size > 0 && (
          <>
            <h3>Missed, by lesson</h3>
            <ul className="missed">
              {[...missed.entries()].sort((a, b) => a[0] - b[0]).map(([l, n]) => (
                <li key={l}><button className="link" onClick={() => onLesson(l)}>Lesson {l + 1}: {m.lessons[l].title}</button> · {n} missed</li>
              ))}
            </ul>
          </>
        )}
        {!practice && <p className="muted small">Every test question is now in your spaced review; the missed ones come back first.</p>}
        <button className="primary" onClick={onExit}>Back to the module</button>
      </div>
    )
  }

  const q = qs[i]
  return (
    <div className="test">
      <div className="progress">
        {qs.map((_, j) => <span key={j} className={`dot ${j < i ? (answers[j]?.correct ? 'done' : 'miss') : ''} ${j === i ? 'now' : ''}`} />)}
        <button className="ghost small" onClick={onExit}>{practice ? 'Leave practice' : 'Leave test'}</button>
      </div>
      <QuestionCard
        key={q.id}
        q={q}
        m={m}
        label={`Question ${i + 1} of ${qs.length} · ${practice ? 'practice' : 'scored'}`}
        onDone={async (r) => {
          const a = [...answers, { qid: q.id, lesson: q.lesson, correct: r.correct, given: r.given }]
          setAnswers(a)
          if (r.correct && sound) swish()
          if (i + 1 < qs.length) setI(i + 1)
          else if (practice) {
            await repo.recordPractice(moduleId, a, started.current)
            const score = a.filter((x) => x.correct).length
            setResult({ score, total: a.length, passed: false })
          } else setResult(await repo.saveAttempt(moduleId, a, started.current))
        }}
      />
    </div>
  )
}
