import { useLiveQuery } from 'dexie-react-hooks'
import { MODULES } from '../course'
import { LEVELS } from '../core/progress'
import { weekStart } from '../core/week'
import { useRepo } from './context'

export function Progress() {
  const repo = useRepo()
  const d = useLiveQuery(async () => {
    const now = new Date()
    const s = await repo.settings()
    const sessions = await repo.db.session_log.where('startedAt').aboveOrEqual(weekStart(now).toISOString()).count()
    const attempts = await repo.db.attempt.orderBy('finishedAt').reverse().toArray()
    const levels = await repo.levels()
    const reviews = await repo.db.review_log.where('reviewedAt').aboveOrEqual(weekStart(now).toISOString()).toArray()
    const due = (await repo.reviewQueue(now)).length
    return { s, sessions, attempts, levels, reviews, due }
  }, [repo])
  if (!d) return null
  const pct = Math.min(1, d.sessions / d.s.weeklyTarget)
  return (
    <div className="progress-page">
      <div className="stats">
        <div className="card stat">
          <div className="label">This week</div>
          <div className="ring" style={{ ['--p' as string]: pct }}><span>{d.sessions}<small>/{d.s.weeklyTarget}</small></span></div>
          <p className="muted small">Lessons, tests and reviews count. Missing a day costs nothing; the week resets on Monday.</p>
        </div>
        <div className="card stat">
          <div className="label">Review</div>
          <div className="big-num">{d.reviews.filter((r) => r.correct).length}<small>/{d.reviews.length} right this week</small></div>
          <p className="muted small">{d.due} due now.</p>
        </div>
      </div>
      <div className="card">
        <h2>Modules</h2>
        <table className="attempts">
          <thead><tr><th>Module</th><th>Level</th><th>Best score</th></tr></thead>
          <tbody>{MODULES.map((m) => {
            const best = d.attempts.filter((a) => a.moduleId === m.id).sort((a, b) => b.score / b.total - a.score / a.total)[0]
            return <tr key={m.id}><td>{m.number}. {m.title}</td><td>{LEVELS[d.levels.get(m.id) ?? 0]}</td><td>{best ? `${best.score} / ${best.total}` : '—'}</td></tr>
          })}</tbody>
        </table>
      </div>
      <div className="card">
        <h2>Test history</h2>
        {d.attempts.length === 0 ? <p className="muted">No tests yet.</p> : (
          <table className="attempts">
            <thead><tr><th>Date</th><th>Module</th><th>Score</th><th>Result</th></tr></thead>
            <tbody>{d.attempts.map((a) => (
              <tr key={a.id}><td>{new Date(a.finishedAt).toLocaleDateString()}</td><td>{MODULES.find((m) => m.id === a.moduleId)?.title}</td><td>{a.score} / {a.total}</td><td className={a.passed ? 'ok' : 'no'}>{a.passed ? 'Passed' : 'Not yet'}</td></tr>
            ))}</tbody>
          </table>
        )}
      </div>
    </div>
  )
}
