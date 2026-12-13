import { useLiveQuery } from 'dexie-react-hooks'
import { useEffect } from 'react'
import { useRepo } from './context'
import { weekStart } from '../core/week'

export function Today({ onStart }: { onStart: (mode: 'full' | 'two_minute') => void }) {
  const repo = useRepo()
  const data = useLiveQuery(async () => {
    const now = new Date()
    const s = await repo.settings()
    const due = await repo.warmup(now)
    const next = await repo.nextNewPlace()
    const week = await repo.db.session_log.where('startedAt').aboveOrEqual(weekStart(now).toISOString()).count()
    const levels = await repo.levels()
    const lit = [...levels.values()].filter((l) => l >= 2).length
    const total = await repo.db.place.count()
    return { s, due: due.length, next, week, lit, total }
  }, [repo])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).tagName === 'INPUT' || (e.target as HTMLElement).tagName === 'TEXTAREA') return
      if (e.key === 'Enter') onStart(data?.s.twoMinuteDefault ? 'two_minute' : 'full')
      if (e.key === 't') onStart('two_minute')
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  if (!data) return null
  const { s, due, next, week, lit, total } = data
  const pct = Math.min(1, week / s.weeklyTarget)
  return (
    <div className="today">
      <section className="hero card">
        <p className="eyebrow">Today</p>
        <h1>
          {due > 0 ? `${due} recall${due === 1 ? '' : 's'} ready` : 'No recalls due'}
          {next ? <span className="and"> + a new place</span> : null}
        </h1>
        {next && <p className="lead">Next on the Spine: <strong>Stop {next.spine}, {next.title}</strong></p>}
        <div className="actions">
          <button className="primary huge" onClick={() => onStart('full')} disabled={!due && !next}>
            Start session <kbd>Enter</kbd>
          </button>
          <button className="ghost" onClick={() => onStart('two_minute')} disabled={!due}>
            Two-minute mode <kbd>T</kbd>
          </button>
        </div>
        <p className="muted small">About 10 minutes: warm-up recalls mixed across regions, then one new place. Two-minute mode runs only the warm-up, for low-energy days.</p>
      </section>

      <section className="stats">
        <div className="card stat">
          <div className="label">This week</div>
          <div className="ring" style={{ ['--p' as string]: pct }}>
            <span>{week}<small>/{s.weeklyTarget}</small></span>
          </div>
          <p className="muted small">Sessions toward your weekly target. Missing a day costs nothing; the week resets on Monday.</p>
        </div>
        <div className="card stat">
          <div className="label">Places lit</div>
          <div className="big-num">{lit}<small>/{total}</small></div>
          <p className="muted small">At Recalled or above. Places open the paths that depend on them at that level.</p>
        </div>
      </section>
    </div>
  )
}
