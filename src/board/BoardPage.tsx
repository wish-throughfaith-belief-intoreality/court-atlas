import { useEffect, useMemo, useRef, useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { useRepo } from '../ui/context'
import { Editor, withTail } from './Editor'
import { Predict } from './Predict'
import { courseSets, playForKey, playKey, setKey } from './library'
import { blankPlay, parsePredictId, playFromSet, predictableSteps, type Play } from './model'
import { useBoard } from './store'
import { Court } from './Court'

type View = { at: 'list' } | { at: 'edit' } | { at: 'predict'; play: Play; key: string; steps: number[] }

/** The Coach's Board: your plays, the course's sets, and Predict the play. */
export function BoardPage({ sound }: { sound: boolean }) {
  const repo = useRepo()
  const [view, setView] = useState<View>({ at: 'list' })
  const mine = useLiveQuery(() => repo.plays(), [repo]) ?? []
  const due = useLiveQuery(() => repo.predictDue(), [repo, view]) ?? []
  const sets = useMemo(() => courseSets(), [])
  const load = useBoard((s) => s.load)
  const [saved, setSaved] = useState(true)
  const loaded = useRef<Play | null>(null)

  // Autosave: the first edit to a play stores it; later edits update it.
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined
    const unsub = useBoard.subscribe((s, prev) => {
      if (s.play === prev.play || s.play === loaded.current) return
      if (prev.play.id === s.play.id && JSON.stringify({ ...prev.play, updatedAt: 0 }) === JSON.stringify({ ...s.play, updatedAt: 0 })) return
      setSaved(false)
      clearTimeout(timer)
      timer = setTimeout(async () => {
        const p = useBoard.getState().play
        const id = await repo.savePlay(p)
        if (p.id == null) {
          const t = useBoard.temporal.getState()
          t.pause()
          useBoard.setState((st) => ({ play: { ...st.play, id } }))
          t.resume()
        }
        setSaved(true)
      }, 600)
    })
    return () => { unsub(); clearTimeout(timer) }
  }, [repo])

  const open = (p: Play) => {
    const q = withTail(structuredClone(p))
    loaded.current = q
    load(q)
    setSaved(p.id != null)
    setView({ at: 'edit' })
  }

  const predict = (p: Play, key: string, steps?: number[]) => {
    const s = steps ?? predictableSteps(p)
    setView({ at: 'predict', play: p, key, steps: s })
  }

  const runDue = () => {
    const byKey = new Map<string, number[]>()
    for (const r of due) { const d = parsePredictId(r.itemId); if (d) byKey.set(d.key, [...(byKey.get(d.key) ?? []), d.step]) }
    for (const [key, steps] of byKey) {
      const p = playForKey(key, mine)
      if (p) return predict(p, key, steps.sort((a, b) => a - b).filter((k) => k < p.steps.length))
    }
  }

  if (view.at === 'edit') return <Editor saved={saved} onBack={() => setView({ at: 'list' })} />
  if (view.at === 'predict') return <Predict real={view.play} playKey={view.key} steps={view.steps} sound={sound} onExit={() => setView({ at: 'list' })} />

  return (
    <div className="board-page">
      <div className="card hero board-hero">
        <p className="eyebrow">Coach's Board</p>
        <h1>Draw it. Run it. <span className="and">Predict it.</span></h1>
        <p className="lead">Draw plays with cuts, passes, dribbles and screens, step by step, then watch them run. In Predict, you draw the next step of a set yourself before the real one plays over your lines.</p>
        <div className="row gap">
          <button className="primary huge" onClick={() => open(blankPlay())}>New play</button>
          <button className="huge" disabled={!due.length} onClick={runDue}>{due.length ? `Predict: ${due.length} step${due.length === 1 ? '' : 's'} due` : 'No predictions due'}</button>
        </div>
      </div>

      <h2>Your plays</h2>
      {mine.length ? (
        <div className="play-grid">
          {mine.map((p) => (
            <PlayCard key={p.id} play={p} onOpen={() => open(p)} onPredict={predictableSteps(p).length ? () => predict(p, playKey(p)!) : undefined}
              onDelete={() => { if (confirmDelete(p.name)) repo.deletePlay(p.id!) }} />
          ))}
        </div>
      ) : <p className="muted">Nothing saved yet. Start a new play, or open a course set below and make it your own. Plays save as you draw.</p>}

      <h2>From the course</h2>
      <p className="muted small">The sets from the Floor, with the man-to-man defense the Floor solves for each step. Opening one makes your own copy; the course version never changes.</p>
      <div className="play-grid">
        {sets.map((s) => {
          const p = playFromSet(s)
          return <PlayCard key={s.id} play={p} onOpen={() => open({ ...p, name: p.name + ' (my version)' })} onPredict={() => predict(p, setKey(s.id))} />
        })}
      </div>
    </div>
  )
}

// A plain confirm keeps deletes deliberate without a custom dialog.
function confirmDelete(name: string) {
  return window.confirm(`Delete "${name}"? This can't be undone.`)
}

function PlayCard({ play, onOpen, onPredict, onDelete }: { play: Play; onOpen: () => void; onPredict?: () => void; onDelete?: () => void }) {
  const n = play.steps.filter((s) => s.actions.length).length
  return (
    <div className="play-card">
      <button className="thumb" onClick={onOpen} aria-label={`Open ${play.name}`}>
        <Court play={play} step={0} tool="move" readOnly />
      </button>
      <div className="pc-body">
        <b>{play.name}</b>
        <span className="muted small">{n} step{n === 1 ? '' : 's'}{play.desc ? ` · ${play.desc}` : ''}</span>
        <div className="row gap">
          <button className="small" onClick={onOpen}>Open</button>
          {onPredict && <button className="small" onClick={onPredict}>Predict</button>}
          {onDelete && <button className="small ghost" onClick={onDelete}>Delete</button>}
        </div>
      </div>
    </div>
  )
}
