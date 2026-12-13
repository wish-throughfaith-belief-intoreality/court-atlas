import { useLiveQuery } from 'dexie-react-hooks'
import { useState } from 'react'
import type { DrillType, PlanSegment, PracticePlan } from '../core/types'
import { checkPlan } from '../core/plancheck'
import { isoDate } from '../core/week'
import { useRepo } from './context'

const DRILL_TYPES: { v: DrillType; label: string }[] = [
  { v: 'blocked', label: 'Blocked' },
  { v: 'random', label: 'Random / mixed' },
  { v: 'small_sided', label: 'Small-sided game' },
  { v: 'constraints', label: 'Constraints-led' },
  { v: 'competitive', label: 'Competitive' },
]

const blankSeg = (): PlanSegment => ({ placeId: '', minutes: 10, drill: '', drillType: 'blocked', cues: '' })

export function Practice() {
  const repo = useRepo()
  const [editing, setEditing] = useState<PracticePlan | null>(null)
  const plans = useLiveQuery(() => repo.db.practice_plan.orderBy('date').reverse().toArray(), [repo])
  if (editing) return <PlanEditor plan={editing} onClose={() => setEditing(null)} />
  return (
    <div className="practice">
      <div className="card">
        <h1>Practice builder</h1>
        <p className="lead">Build a practice from places you are learning. The builder asks questions based on the Learning science stops. When you run a plan and log how it went, each place in it moves toward Applied.</p>
        <button className="primary" onClick={() => setEditing({ date: isoDate(new Date()), goal: '', segments: [blankSeg()], status: 'draft' })}>New practice plan</button>
      </div>
      {plans?.map((p) => (
        <button key={p.id} className="card plan-row" onClick={() => setEditing(p)}>
          <span className="date">{p.date}</span>
          <span className="t">{p.goal || 'Untitled practice'}</span>
          <span className="muted">{p.segments.reduce((a, s) => a + Number(s.minutes || 0), 0)} min · {p.segments.length} segments</span>
          <span className={`status ${p.status}`}>{p.status === 'run' ? 'Run' : 'Draft'}</span>
        </button>
      ))}
    </div>
  )
}

function PlanEditor({ plan, onClose }: { plan: PracticePlan; onClose: () => void }) {
  const repo = useRepo()
  const [p, setP] = useState<PracticePlan>(plan)
  const [minutes, setMinutes] = useState(150)
  const [note, setNote] = useState(plan.runNote ?? '')
  const places = useLiveQuery(() => repo.db.place.orderBy('spine').toArray(), [repo])
  const notes = checkPlan(p, minutes)

  const setSeg = (i: number, patch: Partial<PlanSegment>) => setP({ ...p, segments: p.segments.map((s, j) => (j === i ? { ...s, ...patch } : s)) })
  const move = (i: number, d: number) => {
    const segs = [...p.segments]
    const j = i + d
    if (j < 0 || j >= segs.length) return
    ;[segs[i], segs[j]] = [segs[j], segs[i]]
    setP({ ...p, segments: segs })
  }
  const save = async () => {
    const id = await repo.db.practice_plan.put(p)
    setP({ ...p, id: id as number })
    return id as number
  }
  const run = async () => {
    const id = await save()
    await repo.runPlan(id, note)
    onClose()
  }
  const remove = async () => {
    if (p.id && confirmDelete()) await repo.db.practice_plan.delete(p.id)
    onClose()
  }

  return (
    <div className="plan-editor">
      <div className="card">
        <button className="ghost small" onClick={onClose}>← Plans</button>
        <div className="row">
          <label>Date<input type="date" value={p.date} onChange={(e) => setP({ ...p, date: e.target.value })} /></label>
          <label className="grow">Goal for this practice<input value={p.goal} placeholder="What should players leave better at?" onChange={(e) => setP({ ...p, goal: e.target.value })} /></label>
          <label>Session length (min)<input type="number" min={30} max={240} value={minutes} onChange={(e) => setMinutes(Number(e.target.value))} /></label>
        </div>
      </div>

      <div className="segments">
        {p.segments.map((s, i) => (
          <div key={i} className="card segment">
            <div className="seg-no">{i + 1}</div>
            <div className="seg-fields">
              <div className="row">
                <label className="grow">Drill<input value={s.drill} placeholder="e.g. 3v3 no-dribble" onChange={(e) => setSeg(i, { drill: e.target.value })} /></label>
                <label>Type
                  <select value={s.drillType} onChange={(e) => setSeg(i, { drillType: e.target.value as DrillType })}>
                    {DRILL_TYPES.map((d) => <option key={d.v} value={d.v}>{d.label}</option>)}
                  </select>
                </label>
                <label className="narrow">Min<input type="number" min={1} value={s.minutes} onChange={(e) => setSeg(i, { minutes: Number(e.target.value) })} /></label>
              </div>
              <div className="row">
                <label>Place it trains
                  <select value={s.placeId} onChange={(e) => setSeg(i, { placeId: e.target.value })}>
                    <option value="">None</option>
                    {places?.map((pl) => <option key={pl.id} value={pl.id}>{pl.spine}. {pl.title}</option>)}
                  </select>
                </label>
                <label className="grow">Cues (one or two)<input value={s.cues} placeholder="e.g. land quiet" onChange={(e) => setSeg(i, { cues: e.target.value })} /></label>
              </div>
            </div>
            <div className="seg-tools">
              <button className="ghost small" aria-label="Move up" onClick={() => move(i, -1)}>↑</button>
              <button className="ghost small" aria-label="Move down" onClick={() => move(i, 1)}>↓</button>
              <button className="ghost small" aria-label="Remove segment" onClick={() => setP({ ...p, segments: p.segments.filter((_, j) => j !== i) })}>✕</button>
            </div>
          </div>
        ))}
        <button className="ghost" onClick={() => setP({ ...p, segments: [...p.segments, blankSeg()] })}>+ Add segment</button>
      </div>

      <div className="card coach-notes">
        <h3>Questions on this plan</h3>
        <ul>{notes.map((n, i) => <li key={i} className={n.tone}>{n.text}</li>)}</ul>
        <p className="muted small">Rule-based for now. Claude takes this over when the tutor server is built.</p>
      </div>

      <div className="card">
        <div className="actions">
          {p.id && <button className="ghost" onClick={remove}>Delete</button>}
          <button onClick={async () => { await save(); onClose() }}>Save draft</button>
        </div>
        {p.status !== 'run' ? (
          <>
            <h3>After you run it</h3>
            <label>How did it go? One honest line is enough.<textarea rows={2} value={note} onChange={(e) => setNote(e.target.value)} /></label>
            <div className="actions"><button className="primary" disabled={!note.trim()} onClick={run}>Mark as run and log it</button></div>
          </>
        ) : (
          <p className="muted">Run and logged{p.runAt ? ` on ${p.runAt.slice(0, 10)}` : ''}: {p.runNote}</p>
        )}
      </div>
    </div>
  )
}

function confirmDelete() {
  return window.confirm('Delete this practice plan?')
}
