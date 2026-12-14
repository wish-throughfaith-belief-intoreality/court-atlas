import { useEffect, useMemo, useRef, useState } from 'react'
import { shuffle } from '../core/progress'
import type { Module, Question } from '../course/types'
import { Floor } from '../floor/Floor'
import { SourceRef } from './Sources'

export interface QResult {
  correct: boolean
  given: string
  latencyMs: number
}

/**
 * One question with immediate feedback. Multiple choice and court placement
 * are marked automatically; short answers are marked by you against the
 * model answer. Keys: 1-4 pick, Enter continue.
 */
export function QuestionCard({ q, m, onDone, label }: { q: Question; m: Module; onDone: (r: QResult) => void; label?: string }) {
  const [picked, setPicked] = useState<number | null>(null)
  const [text, setText] = useState('')
  const [revealed, setRevealed] = useState(false)
  const [result, setResult] = useState<QResult | null>(null)
  const [placeMsg, setPlaceMsg] = useState<string | null>(null)
  const start = useRef(performance.now())
  const box = useRef<HTMLTextAreaElement>(null)
  const next = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    setPicked(null); setText(''); setRevealed(false); setResult(null); setPlaceMsg(null)
    start.current = performance.now()
    if (q.kind === 'short') box.current?.focus()
  }, [q.id, q.kind])
  useEffect(() => { if (result) next.current?.focus() }, [result])

  // Options are shown in a fresh random order each time, so position never gives the answer away.
  const order = useMemo(() => (q.kind === 'mc' ? shuffle(q.options.map((_, i) => i)) : []), [q])

  const finish = (correct: boolean, given: string) => setResult({ correct, given, latencyMs: Math.round(performance.now() - start.current) })

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).tagName === 'TEXTAREA') return
      if (q.kind === 'mc' && !result) {
        const n = Number(e.key)
        if (n >= 1 && n <= order.length) { const i = order[n - 1]; setPicked(i); finish(i === q.answer, q.options[i]) }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  return (
    <div className={`qcard ${result ? (result.correct ? 'is-right' : 'is-wrong') : ''}`}>
      <div className="qmeta">
        {label && <span>{label}</span>}
        <span>{m.title} · Lesson {q.lesson + 1}</span>
      </div>
      <h2 className="prompt">{q.prompt}</h2>
      {q.kind !== 'place' && q.floor && (
        <div className="qfloor">
          <p className="muted small">Use the board: step through the beats or press Run before you answer.</p>
          <Floor mode="lesson" set={q.floor.set} scheme={q.floor.scheme} coverage={q.floor.coverage} beat={q.floor.beat} sets={q.floor.sets} />
        </div>
      )}

      {q.kind === 'mc' && (
        <div className="options">
          {order.map((i, pos) => { const o = q.options[i]; return (
            <button
              key={i}
              className={`option ${picked === i ? 'picked' : ''} ${result && i === q.answer ? 'answer' : ''}`}
              disabled={!!result}
              onClick={() => { setPicked(i); finish(i === q.answer, o) }}
            >
              <kbd>{pos + 1}</kbd> {o}
            </button>
          ) })}
        </div>
      )}

      {q.kind === 'short' && (
        <>
          <textarea
            ref={box} rows={3} value={text} readOnly={revealed}
            placeholder="Answer in your own words, then press Enter"
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); if (!revealed && text.trim()) setRevealed(true) } }}
          />
          {!revealed ? (
            <div className="actions"><button className="primary" disabled={!text.trim()} onClick={() => setRevealed(true)}>Check <kbd>Enter</kbd></button></div>
          ) : !result ? (
            <>
              <div className="model"><div className="label">Model answer</div><p>{q.answer}</p></div>
              <p className="muted small">Mark yourself honestly: does your answer contain the key points?</p>
              <div className="actions">
                <button className="miss" onClick={() => finish(false, text)}>Not yet</button>
                <button className="primary" onClick={() => finish(true, text)}>I had it</button>
              </div>
            </>
          ) : null}
        </>
      )}

      {q.kind === 'place' && (
        <>
          <p className="muted small">Tap the court where that defender belongs. Within {q.tolerance} m counts as correct.</p>
          <Floor
            mode="quiz" set={q.floor.set} scheme={q.floor.scheme} coverage={q.floor.coverage} beat={q.floor.beat} sets={q.floor.sets}
            quiz={{ hide: q.hide, onAnswer: (metres) => {
              const ok = metres <= q.tolerance
              setPlaceMsg(`${metres.toFixed(1)} m from the spot.`)
              finish(ok, `${metres.toFixed(1)} m`)
            } }}
          />
          {placeMsg && <p className="muted">{placeMsg} The dashed line runs from your tap to the spot the scheme's rules give.</p>}
        </>
      )}

      {result && (
        <div className="feedback">
          <p className="verdict">{result.correct ? 'Correct.' : 'Not quite.'}</p>
          <p>{q.explain}</p>
          {q.sources && q.sources.length > 0 && (
            <p className="muted small">Source: {q.sources.map((s, i) => <SourceRef key={s} m={m} id={s} sep={i > 0} />)}</p>
          )}
          <div className="actions">
            <button ref={next} className="primary" onClick={() => onDone(result)}>Continue <kbd>Enter</kbd></button>
          </div>
        </div>
      )}
    </div>
  )
}
