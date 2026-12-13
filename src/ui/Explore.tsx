import { useEffect, useRef, useState } from 'react'
import type { Place } from '../core/types'
import { REGION_NAME, useRepo } from './context'

/** Guess-first: commit to a guess, see the answer at once, then short teaching steps. */
export function Explore({ place, scouting, onDone }: { place: Place; scouting?: boolean; onDone: () => void }) {
  const repo = useRepo()
  const [phase, setPhase] = useState<'guess' | 'reveal' | 'teach'>('guess')
  const [text, setText] = useState('')
  const [guessId, setGuessId] = useState<number | null>(null)
  const [step, setStep] = useState(0)
  const box = useRef<HTMLTextAreaElement>(null)
  const next = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (phase === 'guess') box.current?.focus()
    else next.current?.focus()
  }, [phase, step])

  const commit = async () => {
    if (!text.trim()) return
    const id = await repo.recordGuess(place.id, text.trim(), !!scouting)
    setGuessId(id as number)
    setPhase('reveal')
  }

  const judge = async (close: boolean) => {
    if (guessId != null) await repo.markGuess(guessId, close)
    await repo.refreshLevel(place.id)
    if (scouting) onDone()
    else setPhase('teach')
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (phase === 'reveal' && (e.key === 'y' || e.key === 'n')) judge(e.key === 'y')
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  return (
    <div className="card explore" data-region={place.region}>
      <div className="card-top">
        <span className={`region-chip r-${place.region}`}>{REGION_NAME[place.region]}</span>
        <span className="new-chip">{scouting ? 'scouting' : 'new place'}</span>
        <span className={`ev ev-${place.evidence}`}>{place.evidence}</span>
      </div>
      <h1 className="place-title">{place.title}</h1>

      {phase === 'guess' && (
        <>
          <p className="lead">Guess first. You are not expected to know this yet; a committed guess followed by the answer helps it stick.</p>
          <h2 className="prompt">{place.guessPrompt}</h2>
          <textarea
            ref={box}
            rows={3}
            value={text}
            placeholder="Your best guess, then Enter"
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault()
                commit()
              }
            }}
          />
          <div className="actions">
            <button className="primary" onClick={commit} disabled={!text.trim()}>Commit guess <kbd>Enter</kbd></button>
          </div>
        </>
      )}

      {phase === 'reveal' && (
        <>
          <div className="your-guess"><div className="label">Your guess</div><p>{text}</p></div>
          <div className="answer"><div className="label">Answer</div><p>{place.guessAnswer}</p></div>
          <p>Was your guess close?</p>
          <div className="actions">
            <button onClick={() => judge(false)}>Not really <kbd>N</kbd></button>
            <button className="primary" onClick={() => judge(true)}>Close <kbd>Y</kbd></button>
          </div>
          <p className="muted small">A miss goes on your misconceptions list in the Journal. That list is useful, not a score.</p>
        </>
      )}

      {phase === 'teach' && (
        <>
          <div className="steps">
            {place.teach.slice(0, step + 1).map((t, i) => (
              <p key={i} className={i === step ? 'step current' : 'step'}>{t}</p>
            ))}
          </div>
          <div className="actions">
            <span className="muted small">{step + 1} of {place.teach.length}</span>
            <button
              ref={next}
              className="primary"
              onClick={() => (step + 1 < place.teach.length ? setStep(step + 1) : onDone())}
            >
              {step + 1 < place.teach.length ? 'Next' : 'Now recall it'} <kbd>Enter</kbd>
            </button>
          </div>
          {place.sourceNote && <p className="muted small">Source: {place.sourceNote}</p>}
        </>
      )}
    </div>
  )
}
