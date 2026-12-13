import { useLiveQuery } from 'dexie-react-hooks'
import { useRepo } from './context'
import { weekStart } from '../core/week'
import { RATING_NAME } from '../core/rating'

export function Journal() {
  const repo = useRepo()
  const data = useLiveQuery(async () => {
    const now = new Date()
    const ws = weekStart(now).toISOString()
    const s = await repo.settings()
    const sessions = await repo.db.session_log.where('startedAt').aboveOrEqual(ws).toArray()
    const reviews = await repo.db.review_log.where('reviewedAt').aboveOrEqual(ws).toArray()
    const guesses = await repo.db.guess.filter((g) => g.wasCorrect === false).reverse().sortBy('madeAt')
    const places = new Map((await repo.db.place.toArray()).map((p) => [p.id, p]))
    const reps = await repo.db.rep_log.orderBy('doneAt').reverse().limit(10).toArray()
    return { s, sessions, reviews, guesses, places, reps }
  }, [repo])
  if (!data) return null
  const { s, sessions, reviews, guesses, places, reps } = data
  const byRating = [1, 2, 3, 4].map((r) => reviews.filter((x) => x.rating === r).length)
  return (
    <div className="journal">
      <div className="card">
        <h1>This week</h1>
        <p className="big">{sessions.length} of {s.weeklyTarget} sessions · {reviews.length} recalls</p>
        <div className="bars">
          {byRating.map((n, i) => (
            <div key={i} className={`bar b${i + 1}`} style={{ flexGrow: n || 0.0001 }} title={`${RATING_NAME[i + 1]}: ${n}`}>
              {n > 0 && <span>{RATING_NAME[i + 1]} {n}</span>}
            </div>
          ))}
        </div>
        <p className="muted small">Again and Hard are normal and useful: those are the recalls that do the most work.</p>
      </div>

      <div className="card">
        <h2>Misconceptions</h2>
        <p className="muted small">Guesses you marked as off. Look these over before a practice on the same topic.</p>
        {guesses.length === 0 ? <p className="muted">None yet.</p> : (
          <ul className="miss-list">
            {guesses.map((g) => (
              <li key={g.id}><strong>{places.get(g.placeId)?.title}</strong>: you guessed “{g.text}”. <span className="muted">{places.get(g.placeId)?.guessAnswer}</span></li>
            ))}
          </ul>
        )}
      </div>

      <div className="card">
        <h2>Court log</h2>
        {reps.length === 0 ? <p className="muted">No practices logged yet. Mark a plan as run in the Practice builder.</p> : (
          <ul>{reps.map((r) => <li key={r.id}>{r.doneAt.slice(0, 10)} · {places.get(r.placeId)?.title} · {r.note}</li>)}</ul>
        )}
      </div>
    </div>
  )
}
