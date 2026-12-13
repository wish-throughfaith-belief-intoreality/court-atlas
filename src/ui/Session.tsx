import { useEffect, useState } from 'react'
import type { Item, Place } from '../core/types'
import { LEVELS } from '../core/mastery'
import { useRepo } from './context'
import { Review, type ReviewResult } from './Review'
import { Explore } from './Explore'
import { chime, swish } from './spark'

type Step = { kind: 'review'; item: Item; place: Place; isNew?: boolean } | { kind: 'explore'; place: Place }

interface Outcome {
  reviews: number
  unaided: number
  levelUps: { place: Place; from: number; to: number }[]
  unlocked: Place[]
  fading: Place[]
}

export function Session({ mode, sound, onExit }: { mode: 'full' | 'two_minute'; sound: boolean; onExit: () => void }) {
  const repo = useRepo()
  const [steps, setSteps] = useState<Step[] | null>(null)
  const [idx, setIdx] = useState(0)
  const [flash, setFlash] = useState(false)
  const [toast, setToast] = useState<string | null>(null)
  const [outcome, setOutcome] = useState<Outcome>({ reviews: 0, unaided: 0, levelUps: [], unlocked: [], fading: [] })
  const [done, setDone] = useState(false)
  const [lockedBefore, setLockedBefore] = useState<Set<string>>(new Set())
  const [startLevels, setStartLevels] = useState<Map<string, number>>(new Map())

  useEffect(() => {
    ;(async () => {
      const now = new Date()
      const s = await repo.settings()
      const warm = await repo.warmup(now, mode === 'two_minute' ? 5 : s.warmupMax)
      const list: Step[] = warm.map((e) => ({ kind: 'review', item: e.item, place: e.place, isNew: e.card.reps === 0 }))
      let newPlace: Place | undefined
      if (mode === 'full' && s.newPerSession > 0) {
        newPlace = await repo.nextNewPlace()
        if (newPlace) list.push({ kind: 'explore', place: newPlace })
      }
      const unlocked = await repo.unlockedSet()
      const places = await repo.db.place.toArray()
      setLockedBefore(new Set(places.filter((p) => !unlocked.has(p.id)).map((p) => p.id)))
      setStartLevels(await repo.levels())
      await repo.db.session_log.add({ startedAt: now.toISOString(), mode, reviews: warm.length, newPlace: newPlace?.id })
      setSteps(list)
      if (list.length === 0) setDone(true)
    })()
  }, [repo, mode])

  const advance = async (extra: Step[] = []) => {
    const next = [...(steps ?? []), ...extra]
    setSteps(next)
    if (idx + 1 < next.length) setIdx(idx + 1)
    else await finish()
  }

  const finish = async () => {
    const now = new Date()
    const unlocked = await repo.unlockedSet()
    const places = await repo.db.place.toArray()
    const fading: Place[] = []
    for (const p of places) {
      const g = await repo.glow(p.id, now)
      if (g !== null && g < 0.85) fading.push(p)
    }
    const levels = await repo.levels()
    const levelUps = places
      .filter((p) => (levels.get(p.id) ?? 0) > (startLevels.get(p.id) ?? 0))
      .map((p) => ({ place: p, from: startLevels.get(p.id) ?? 0, to: levels.get(p.id) ?? 0 }))
    setOutcome((o) => ({ ...o, levelUps, unlocked: places.filter((p) => lockedBefore.has(p.id) && unlocked.has(p.id)), fading }))
    setDone(true)
  }

  const onReview = async (step: Extract<Step, { kind: 'review' }>, r: ReviewResult) => {
    const res = await repo.answer({ itemId: step.item.id, rung: r.rung, correct: r.correct, easy: r.easy, latencyMs: r.latencyMs, guessedFirst: !!step.isNew })
    const unaided = r.correct && r.rung === 0
    if (unaided) {
      setFlash(true)
      if (sound) swish()
      setTimeout(() => setFlash(false), 650)
    }
    if (res.after > res.before) {
      if (sound) setTimeout(chime, unaided ? 250 : 0)
      setToast(`${step.place.title} reached ${LEVELS[res.after].name}`)
      setTimeout(() => setToast(null), 2600)
    }
    setOutcome((o) => ({
      ...o,
      reviews: o.reviews + 1,
      unaided: o.unaided + (unaided ? 1 : 0),
    }))
    advance()
  }

  const onExplored = async (place: Place) => {
    await repo.startPlace(place.id)
    const items = await repo.db.item.where({ placeId: place.id }).toArray()
    advance(items.filter((i) => i.type === 'cue_card').map((item) => ({ kind: 'review' as const, item, place, isNew: true })))
  }

  if (!steps) return <div className="card">Loading…</div>

  if (done) return <MapMoment outcome={outcome} empty={steps.length === 0} onExit={onExit} />

  const step = steps[idx]
  const total = steps.length
  return (
    <div className="session">
      <div className="progress" aria-label={`Step ${idx + 1} of ${total}`}>
        {steps.map((s, i) => (
          <span key={i} className={`dot ${i < idx ? 'done' : ''} ${i === idx ? 'now' : ''} ${s.kind}`} />
        ))}
        <button className="ghost small" onClick={finish}>End session</button>
      </div>
      {step.kind === 'review' ? (
        <Review key={idx} item={step.item} place={step.place} isNew={step.isNew} onDone={(r) => onReview(step, r)} />
      ) : (
        <Explore key={idx} place={step.place} onDone={() => onExplored(step.place)} />
      )}
      {flash && <Swish />}
      {toast && <div className="toast" role="status">{toast}</div>}
    </div>
  )
}

function Swish() {
  return (
    <svg className="swish" viewBox="0 0 200 160" aria-hidden="true">
      <path className="arc" d="M10 150 Q 100 -30 160 70" fill="none" />
      <circle className="ball" r="9" />
      <g className="hoop">
        <line x1="142" y1="70" x2="178" y2="70" />
        <path d="M145 70 L150 92 L170 92 L175 70" fill="none" />
      </g>
    </svg>
  )
}

function MapMoment({ outcome, empty, onExit }: { outcome: Outcome; empty: boolean; onExit: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Enter' && onExit()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })
  if (empty)
    return (
      <div className="card moment">
        <h1>Nothing due right now</h1>
        <p>Your reviews are scheduled for later and there is no new place open. That is the scheduler doing its job. Plan a practice, or scout a locked place in the Atlas.</p>
        <button className="primary" onClick={onExit}>Back <kbd>Enter</kbd></button>
      </div>
    )
  return (
    <div className="card moment">
      <h1>Session done</h1>
      <p className="big">
        {outcome.reviews} recalls, {outcome.unaided} without hints.
      </p>
      {outcome.levelUps.length > 0 && (
        <ul className="levelups">
          {outcome.levelUps.map((l) => (
            <li key={l.place.id} className="lit">
              <span className={`region-dot r-${l.place.region}`} /> {l.place.title}: {LEVELS[l.from].name} → <strong>{LEVELS[l.to].name}</strong>
            </li>
          ))}
        </ul>
      )}
      {outcome.unlocked.length > 0 && (
        <p>Paths opened: {outcome.unlocked.map((p) => p.title).join(', ')}.</p>
      )}
      {outcome.fading.length > 0 && (
        <p className="muted">Dimming, worth a visit soon: {outcome.fading.map((p) => p.title).join(', ')}.</p>
      )}
      <button className="primary" onClick={onExit}>Back to today <kbd>Enter</kbd></button>
    </div>
  )
}
