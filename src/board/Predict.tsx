import { useEffect, useMemo, useState } from 'react'
import { useRepo } from '../ui/context'
import { swish } from '../ui/spark'
import { Court, type Tool } from './Court'
import { Legend, TOOLS, ToolIcon } from './Editor'
import { judge, predictId, PREDICT_TOL, type Play, type Verdict } from './model'
import { usePlayback } from './usePlayback'

/** One round of Predict the play: draw the next step, then watch the real one run over your lines. */
export function Predict({ real, playKey, steps, sound, onExit }: { real: Play; playKey: string; steps: number[]; sound: boolean; onExit: () => void }) {
  const repo = useRepo()
  const [i, setI] = useState(0)
  const [mine, setMine] = useState<Play | null>(null)
  const [tool, setTool] = useState<Tool>('cut')
  const [hint, setHint] = useState(false)
  const [res, setRes] = useState<{ verdicts: Verdict[]; score: number; extra: number } | null>(null)
  const [tally, setTally] = useState<number[]>([])
  const pb = usePlayback(() => {})
  const k = steps[i]

  const blank = useMemo(() => {
    if (k == null) return null
    const c = structuredClone(real)
    c.steps = c.steps.slice(0, k + 1)
    c.steps[k] = { ...c.steps[k], actions: [], ink: [] }
    return c
  }, [real, k])
  useEffect(() => { setMine(blank); setRes(null); setHint(false); setTool('cut') }, [blank])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey || res) return
      const t = TOOLS.find((x) => x.key.toLowerCase() === e.key.toLowerCase() && ['cut', 'pass', 'dribble', 'screen', 'erase'].includes(x.id))
      if (t) setTool(t.id)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  if (k == null || !mine)
    return (
      <div className="card moment">
        <h1>Round done</h1>
        <p className="lead">{tally.length ? `${tally.filter((x) => x >= 0.75).length} of ${tally.length} steps read right. Each step comes back on its own schedule, sooner if you missed it.` : 'Nothing to predict in this play yet.'}</p>
        <button className="primary" onClick={onExit}>Back to plays</button>
      </div>
    )

  const step = real.steps[k]
  const prev = k > 0 ? real.steps[k - 1] : null
  const drawn = mine.steps[k].actions
  const check = async () => {
    const r = judge(step.actions, drawn, real, k)
    setRes({ verdicts: r.verdicts, score: r.score, extra: r.extra.length })
    setTally([...tally, r.score])
    await repo.recordPredict(predictId(playKey, k), r.score >= 0.75)
    if (sound && r.score >= 0.75) swish()
    pb.start(k, k + 1, 1800)
  }

  return (
    <div className="predict">
      <div className="board-head">
        <button className="ghost small" onClick={onExit}>End round</button>
        <h2>{real.name}</h2>
        <span className="muted small">Step {i + 1} of {steps.length} to predict</span>
      </div>
      <div className="board-main">
        <div className="board-court">
          {res
            ? <Court play={real} step={k} tool="move" readOnly anim={pb.anim} ghost={drawn} />
            : <Court play={mine} step={k} tool={tool} offenseOnly onEdit={(fn) => setMine(fn(mine))} />}
        </div>
        <aside className="board-side">
          {!res ? (
            <>
              <p className="eyebrow">Predict the play</p>
              <h3>What happens next?</h3>
              {prev ? <p className="small"><b>Just happened: {prev.title ?? `step ${k}`}.</b> {prev.note}</p> : <p className="small">This is the set. {real.desc}</p>}
              <p className="small muted">Draw every offensive move for the next step: cuts, screens, the dribble and the pass. A move counts if it is the right kind and ends within {PREDICT_TOL} m of the real spot.</p>
              <div className="board-tools col">
                {TOOLS.filter((t) => ['cut', 'pass', 'dribble', 'screen', 'erase'].includes(t.id)).map((t) => (
                  <button key={t.id} className={`tool ${tool === t.id ? 'on' : ''} t-${t.id}`} onClick={() => setTool(t.id)} title={t.tip}><ToolIcon t={t.id} /> {t.label} <kbd>{t.key}</kbd></button>
                ))}
              </div>
              {hint ? <p className="small hint">Hint: <b>{step.title ?? 'no title on this step'}</b></p> : <button className="link small" onClick={() => setHint(true)}>Show a hint</button>}
              <div className="row gap">
                <button className="primary" onClick={check}>Check <kbd>Enter</kbd></button>
                <button className="small" disabled={!drawn.length} onClick={() => setMine(blank)}>Start over</button>
              </div>
              <EnterTo run={check} />
              <Legend />
            </>
          ) : (
            <>
              <p className={`eyebrow ${res.score >= 0.75 ? 'good' : 'miss'}`}>{Math.round(res.score * 100)}% · {res.score >= 0.75 ? 'Read it' : 'Not yet'}</p>
              <h3>{step.title ?? `Step ${k + 1}`}</h3>
              <p className="small">{step.note}</p>
              <ul className="verdicts">
                {res.verdicts.map((v, j) => <li key={j} className={v.ok ? 'ok' : 'no'}>{v.why}</li>)}
              </ul>
              {res.extra > 0 && <p className="small muted">You also drew {res.extra} move{res.extra > 1 ? 's' : ''} that this step doesn't have.</p>}
              <p className="small muted">Your lines are the faint ones.</p>
              <div className="row gap">
                <button className="primary" onClick={() => setI(i + 1)}>Next <kbd>Enter</kbd></button>
                <button className="small" onClick={() => pb.start(k, k + 1, 1800)}>Replay</button>
              </div>
              <EnterTo run={() => setI(i + 1)} />
            </>
          )}
        </aside>
      </div>
    </div>
  )
}

function EnterTo({ run }: { run: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement).tagName
      if (e.key === 'Enter' && tag !== 'BUTTON' && tag !== 'TEXTAREA' && tag !== 'INPUT') { e.preventDefault(); run() }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })
  return null
}
