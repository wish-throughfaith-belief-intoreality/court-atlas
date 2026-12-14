import { useEffect, useState } from 'react'
import { useStore } from 'zustand'
import { Court, type Tool } from './Court'
import { emptyStep, type Play } from './model'
import { redo, undo, useBoard } from './store'
import { usePlayback } from './usePlayback'

export const TOOLS: { id: Tool; label: string; key: string; tip: string }[] = [
  { id: 'move', label: 'Move', key: 'V', tip: 'Drag players. Drag the ball onto a player to hand it over.' },
  { id: 'cut', label: 'Cut', key: '1', tip: 'Drag from a player to draw their run.' },
  { id: 'pass', label: 'Pass', key: '2', tip: 'Drag from the ball handler to a teammate.' },
  { id: 'dribble', label: 'Dribble', key: '3', tip: 'Drag from a player: a zigzag line.' },
  { id: 'screen', label: 'Screen', key: '4', tip: 'Drag from a player to where they set the screen.' },
  { id: 'pen', label: 'Pen', key: '5', tip: 'Free notes. Draw a closed loop to shade an area.' },
  { id: 'erase', label: 'Erase', key: 'E', tip: 'Tap a line or a note to remove it.' },
]

/** Keep exactly one empty step at the end: drawing on the last step opens the next one. */
export function withTail(p: Play): Play {
  const steps = [...p.steps]
  while (steps.length > 1 && !steps[steps.length - 1].actions.length && !steps[steps.length - 2].actions.length && !steps[steps.length - 1].note && !steps[steps.length - 1].ink.length) steps.pop()
  if (steps[steps.length - 1].actions.length) steps.push(emptyStep())
  return { ...p, steps }
}

export function Editor({ onBack, saved }: { onBack: () => void; saved: boolean }) {
  const play = useBoard((s) => s.play)
  const edit = useBoard((s) => s.edit)
  const { pastStates, futureStates } = useStore(useBoard.temporal)
  const [step, setStep] = useState(0)
  const [tool, setTool] = useState<Tool>('cut')
  const [speed, setSpeed] = useState(1)
  const pb = usePlayback((k) => setStep(k))
  const n = play.steps.length
  const k = Math.min(step, n - 1)
  const s = play.steps[k]
  const doEdit = (fn: (p: Play) => Play) => edit((p) => withTail(fn(p)))

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement).tagName
      if (tag === 'TEXTAREA' || tag === 'INPUT') return
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); if (e.shiftKey) redo(); else undo(); return }
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const t = TOOLS.find((x) => x.key.toLowerCase() === e.key.toLowerCase())
      if (t) { setTool(t.id); return }
      if (e.key === ' ') { e.preventDefault(); if (pb.playing) pb.stop(); else pb.start(k >= n - 1 ? 0 : k, n - 1, 1500 / speed); if (k >= n - 1) setStep(0) }
      if (e.key === 'ArrowRight') { pb.stop(); setStep(Math.min(n - 1, k + 1)) }
      if (e.key === 'ArrowLeft') { pb.stop(); setStep(Math.max(0, k - 1)) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const playAll = () => {
    if (pb.playing) return pb.stop()
    const from = k >= n - 1 ? 0 : k
    setStep(from)
    pb.start(from, n - 1, 1500 / speed)
  }

  return (
    <div className="board-editor">
      <div className="board-head">
        <button className="ghost small" onClick={onBack}>All plays</button>
        <input className="play-name" value={play.name} aria-label="Play name" onChange={(e) => edit((p) => ({ ...p, name: e.target.value }))} />
        <span className="muted small">{saved ? 'Saved' : play.id == null ? 'Draw to save' : 'Saving'}</span>
      </div>

      <div className="board-tools" role="toolbar" aria-label="Board tools">
        {TOOLS.map((t) => (
          <button key={t.id} className={`tool ${tool === t.id ? 'on' : ''} t-${t.id}`} onClick={() => setTool(t.id)} title={t.tip}>
            <ToolIcon t={t.id} /> {t.label} <kbd>{t.key}</kbd>
          </button>
        ))}
        <span className="sep" />
        <button className="small" onClick={undo} disabled={!pastStates.length} title="Undo (Cmd Z)">Undo</button>
        <button className="small" onClick={redo} disabled={!futureStates.length} title="Redo (Shift Cmd Z)">Redo</button>
        <button className={`small ${play.showDef ? 'on' : ''}`} onClick={() => edit((p) => ({ ...p, showDef: !p.showDef }))}>{play.showDef ? 'Hide defense' : 'Show defense'}</button>
      </div>
      <p className="tool-tip muted small">{TOOLS.find((t) => t.id === tool)!.tip}</p>

      <div className="board-main">
        <div className="board-court">
          <Court play={play} step={k} tool={tool} anim={pb.anim} onEdit={doEdit} />
        </div>
        <aside className="board-side">
          <div className="steps" role="tablist" aria-label="Steps">
            {play.steps.map((st, i) => (
              <button key={i} role="tab" aria-selected={i === k} className={`stepchip ${i === k ? 'on' : ''} ${st.actions.length ? '' : 'empty'}`} onClick={() => { pb.stop(); setStep(i) }}>
                {i + 1}
              </button>
            ))}
          </div>
          <div className="transport">
            <button className="primary" onClick={playAll}>{pb.playing ? 'Stop' : k >= n - 1 ? 'Play from start' : 'Play'} <kbd>Space</kbd></button>
            {[0.5, 1, 2].map((x) => <button key={x} className={`small ${speed === x ? 'on' : ''}`} onClick={() => setSpeed(x)}>{x}x</button>)}
          </div>
          <label className="fld">
            <span className="small muted">Step {k + 1} title</span>
            <input value={s.title ?? ''} placeholder="e.g. Ball screen right" onChange={(e) => edit((p) => { const c = structuredClone(p); c.steps[k].title = e.target.value; return c })} />
          </label>
          <label className="fld">
            <span className="small muted">Coaching note</span>
            <textarea rows={5} value={s.note} placeholder="What should players read here?" onChange={(e) => edit((p) => { const c = structuredClone(p); c.steps[k].note = e.target.value; return c })} />
          </label>
          <div className="row gap">
            <button className="small" disabled={!s.actions.length && !s.ink.length} onClick={() => doEdit((p) => { const c = structuredClone(p); c.steps[k].actions = []; c.steps[k].ink = []; return c })}>Clear step</button>
            <button className="small" disabled={n < 2} onClick={() => { doEdit((p) => { const c = structuredClone(p); c.steps.splice(k, 1); if (!c.steps.length) c.steps.push(emptyStep()); return c }); setStep(Math.max(0, k - 1)) }}>Delete step</button>
            <button className="small" onClick={() => { doEdit((p) => { const c = structuredClone(p); c.steps.splice(k + 1, 0, emptyStep()); return c }); setStep(k + 1) }}>Insert step after</button>
          </div>
          <Legend />
        </aside>
      </div>
    </div>
  )
}

export function Legend() {
  return (
    <div className="legend-lines small">
      <span><svg viewBox="0 0 40 10"><path d="M2 5 H32" className="ln cut" /><polygon points="38,5 31,1.5 31,8.5" className="ln cut head" /></svg>Cut</span>
      <span><svg viewBox="0 0 40 10"><path d="M2 5 H32" className="ln pass" strokeDasharray="3 2.5" /><polygon points="38,5 31,1.5 31,8.5" className="ln pass head" /></svg>Pass</span>
      <span><svg viewBox="0 0 40 10"><path d="M2 5 L6 2 L10 8 L14 2 L18 8 L22 2 L26 5 H32" className="ln dribble" /><polygon points="38,5 31,1.5 31,8.5" className="ln dribble head" /></svg>Dribble</span>
      <span><svg viewBox="0 0 40 10"><path d="M2 5 H35" className="ln screen" /><line x1="36" y1="0.5" x2="36" y2="9.5" className="ln screen bar" /></svg>Screen</span>
    </div>
  )
}

export function ToolIcon({ t }: { t: Tool }) {
  const p: Record<Tool, React.ReactNode> = {
    move: <path d="M8 1v14M1 8h14M8 1l-2.5 2.5M8 1l2.5 2.5M8 15l-2.5-2.5M8 15l2.5-2.5M1 8l2.5-2.5M1 8l2.5 2.5M15 8l-2.5-2.5M15 8l-2.5 2.5" />,
    cut: <><path d="M2 14 C6 12 8 6 13 3" /><path d="M13 3l-4 .3M13 3l-1 3.8" /></>,
    pass: <><path d="M2 13 L13 3" strokeDasharray="2.2 2" /><path d="M13 3l-4 .3M13 3l-.3 4" /></>,
    dribble: <><path d="M2 13 l2-3 2 2 2-3 2 2 2-3" /><path d="M12 8 L14 4" /></>,
    screen: <><path d="M3 13 L11 5" /><path d="M8.5 2.5 L13.5 7.5" /></>,
    pen: <path d="M2 14 C4 9 7 13 9 8 S13 4 14 2" />,
    erase: <><path d="M3 11 l6-7 5 4-5 6H5z" /><path d="M2 14h12" /></>,
  }
  return <svg className="ti" viewBox="0 0 16 16" aria-hidden="true">{p[t]}</svg>
}
