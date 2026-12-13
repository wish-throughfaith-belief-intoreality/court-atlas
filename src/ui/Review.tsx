import { useEffect, useRef, useState } from 'react'
import type { Item, Place } from '../core/types'
import { REGION_NAME } from './context'

export interface ReviewResult {
  rung: number
  correct: boolean
  easy: boolean
  latencyMs: number
}

const RUNG_LABEL = ['', 'Where to look', 'The cue', 'Part of the answer', 'The full answer']

/**
 * One retrieval. You type (or think) an answer, take hints one rung at a
 * time if stuck, reveal, then judge yourself. The rung becomes the rating.
 * Keys: Enter reveal / continue, Alt+H hint, then 1 missed, 2 got it, 3 easy.
 */
export function Review({ item, place, isNew, onDone }: { item: Item; place: Place; isNew?: boolean; onDone: (r: ReviewResult) => void }) {
  const [text, setText] = useState('')
  const [rung, setRung] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const [restating, setRestating] = useState(false)
  const start = useRef(performance.now())
  const box = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    setText('')
    setRung(0)
    setRevealed(false)
    setRestating(false)
    start.current = performance.now()
    box.current?.focus()
  }, [item.id])

  const hint = () => {
    if (revealed) return
    const next = Math.min(4, rung + 1)
    setRung(next)
    if (next === 4) {
      setRestating(true)
      setText('')
    }
    box.current?.focus()
  }

  const finish = (correct: boolean, easy = false) =>
    onDone({ rung, correct, easy: easy && rung === 0, latencyMs: Math.round(performance.now() - start.current) })

  const submit = () => {
    if (restating) {
      if (text.trim().length < 3) return
      finish(false)
      return
    }
    setRevealed(true)
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey && e.code === 'KeyH') {
        e.preventDefault()
        hint()
        return
      }
      if (!revealed) return
      if (e.key === '1') finish(false)
      if (e.key === '2') finish(true)
      if (e.key === '3' && rung === 0) finish(true, true)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  return (
    <div className="card review" data-region={place.region}>
      <div className="card-top">
        <span className={`region-chip r-${place.region}`}>{REGION_NAME[place.region]}</span>
        <span className="muted">{place.title}</span>
        {isNew && <span className="new-chip">first recall</span>}
      </div>
      <h2 className="prompt">{item.prompt}</h2>

      {rung > 0 && (
        <ol className="hints">
          {item.hints.slice(0, Math.min(rung, 3)).map((h, i) => (
            <li key={i}>
              <span className="rung">Rung {i + 1} · {RUNG_LABEL[i + 1]}</span>
              {h}
            </li>
          ))}
          {rung === 4 && (
            <li className="full">
              <span className="rung">Rung 4 · The full answer</span>
              {item.answer}
            </li>
          )}
        </ol>
      )}

      <label className="sr-only" htmlFor="answer">Your answer</label>
      <textarea
        id="answer"
        ref={box}
        value={text}
        readOnly={revealed}
        placeholder={restating ? 'Now say it back in your own words, then press Enter' : 'Answer from memory (typing is optional, thinking it counts). Enter to reveal.'}
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            if (!revealed) submit()
          }
        }}
        rows={3}
      />

      {!revealed ? (
        <div className="actions">
          {!restating && (
            <button className="ghost" onClick={hint} disabled={rung >= 4}>
              Hint <kbd>Alt H</kbd>
            </button>
          )}
          <button className="primary" onClick={submit}>
            {restating ? 'Done' : 'Reveal'} <kbd>Enter</kbd>
          </button>
        </div>
      ) : (
        <>
          <div className="answer">
            <div className="label">Answer</div>
            <p>{item.answer}</p>
          </div>
          <div className="actions grade">
            <button className="miss" onClick={() => finish(false)}>Missed it <kbd>1</kbd></button>
            <button className="primary" onClick={() => finish(true)}>Got it <kbd>2</kbd></button>
            {rung === 0 && <button className="easy" onClick={() => finish(true, true)}>Easy <kbd>3</kbd></button>}
          </div>
          {rung > 0 && <p className="muted small">You used rung {rung}, so a correct answer counts as {rung >= 3 ? 'Again' : 'Hard'}. That is the scheduler being honest, not a penalty.</p>}
        </>
      )}
    </div>
  )
}
