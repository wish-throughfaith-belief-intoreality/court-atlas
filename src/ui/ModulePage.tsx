import { useLiveQuery } from 'dexie-react-hooks'
import { useState } from 'react'
import { moduleById, testSize } from '../course'
import { REGION_NAME } from '../course/types'
import { LEVELS, isOpen, nextAttemptAt } from '../core/progress'
import { useRepo } from './context'
import { SourceList } from './Sources'

export function ModulePage({ id, onBack, onLesson, onTest, onPractice }: { id: string; onBack: () => void; onLesson: (i: number) => void; onTest: () => void; onPractice: () => void }) {
  const repo = useRepo()
  const m = moduleById(id)!
  const [note, setNote] = useState('')
  const data = useLiveQuery(async () => {
    const e = await repo.evidence(id)
    const s = await repo.settings()
    const levels = await repo.levels()
    return { e, s, levels }
  }, [repo, id])
  if (!data) return null
  const { e, s, levels } = data
  const lvl = levels.get(id) ?? 0
  const done = new Set(e.lessons.map((l) => l.lesson))
  const open = isOpen(m, levels)
  const wait = nextAttemptAt(e.attempts, s.retakeHours, s.retestDays)
  const attempts = [...e.attempts].sort((a, b) => b.finishedAt.localeCompare(a.finishedAt))
  const passed = attempts.some((a) => a.passed)
  const nextLesson = m.lessons.findIndex((_, i) => !done.has(i))
  const coachLesson = m.lessons.find((l) => l.coachIt)

  return (
    <div className="module">
      <button className="ghost small" onClick={onBack}>← Course</button>
      <div className={`card module-head r-${m.region}`}>
        <p className="eyebrow">Module {m.number} · {REGION_NAME[m.region]} · {m.tier} · about {m.minutes} min</p>
        <h1>{m.title}</h1>
        <p className="lead">{m.goal}</p>
        <p><strong>{LEVELS[lvl]}</strong>{lvl >= 2 && lvl < 3 ? ` · retest from ${wait ? wait.toLocaleDateString() : 'now'} to reach Fluent` : ''}</p>
        {!open && <div className="callout">This module opens when you pass its prerequisites. You can still read the lessons.</div>}
        {nextLesson >= 0 && <button className="primary" onClick={() => onLesson(nextLesson)}>{done.size ? 'Next lesson' : 'Start lesson 1'} <kbd>Enter</kbd></button>}
      </div>

      <div className="card">
        <h2>Lessons</h2>
        <ol className="lesson-list">
          {m.lessons.map((l, i) => (
            <li key={i}>
              <button className={`lesson-row ${done.has(i) ? 'done' : ''}`} onClick={() => onLesson(i)}>
                <span className="tick">{done.has(i) ? '✓' : i + 1}</span>
                <span><strong>{l.title}</strong><span className="muted small">{l.objective}</span></span>
              </button>
            </li>
          ))}
        </ol>
      </div>

      <div className="card">
        <h2>Module test</h2>
        <p>{testSize(m)} questions, drawn from a pool of {m.test.length} so each attempt is different. Pass with {Math.ceil(testSize(m) * m.passMark)} or more ({Math.round(m.passMark * 100)}%). You get feedback after every question, and every test question joins your spaced review afterwards.</p>
        {done.size < m.lessons.length && <p className="muted">Finish the lessons first for the best shot. You can still take it now.</p>}
        <div className="actions">
          <button className="primary" disabled={!!wait} onClick={onTest}>{passed ? 'Take the retest' : attempts.length ? 'Retake the test' : 'Take the test'}</button>
          {wait && <span className="muted small">Available {wait.toLocaleString()}. {passed ? 'The retest checks it stuck after a gap.' : 'A day\'s gap helps the retake measure learning, not short-term memory.'}</span>}
        </div>
        {attempts.length > 0 && (
          <table className="attempts">
            <thead><tr><th>Date</th><th>Score</th><th>Result</th></tr></thead>
            <tbody>{attempts.map((a) => (
              <tr key={a.id}><td>{new Date(a.finishedAt).toLocaleDateString()}</td><td>{a.score} / {a.total}</td><td className={a.passed ? 'ok' : 'no'}>{a.passed ? 'Passed' : 'Not yet'}</td></tr>
            ))}</tbody>
          </table>
        )}
      </div>

      {(m.practice?.length ?? 0) > 0 && (
        <div className="card">
          <h2>Practice and scenarios</h2>
          <p>{m.practice!.length} unscored questions that apply the module to game situations, many on The Floor. Practise as often as you like; answered questions join your spaced review.</p>
          <div className="actions"><button onClick={onPractice}>Start practice</button></div>
        </div>
      )}

      {coachLesson && (
        <div className="card">
          <h2>Coach it</h2>
          <p>{coachLesson.coachIt}</p>
          {e.coach.map((c) => <p key={c.id} className="muted small">Logged {new Date(c.doneAt).toLocaleDateString()}: {c.note}</p>)}
          <label>What happened? One honest line.<textarea rows={2} value={note} onChange={(ev) => setNote(ev.target.value)} /></label>
          <div className="actions">
            <button disabled={!note.trim()} onClick={async () => { await repo.logCoach(id, note.trim()); setNote('') }}>Log it</button>
            <span className="muted small">After Fluent, a log moves the module to Applied.</span>
          </div>
        </div>
      )}

      <div className="card">
        <h2>Sources</h2>
        <SourceList m={m} />
      </div>
    </div>
  )
}
