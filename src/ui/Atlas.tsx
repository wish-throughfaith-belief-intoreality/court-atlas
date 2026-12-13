import { useLiveQuery } from 'dexie-react-hooks'
import { useState } from 'react'
import type { Item, Place } from '../core/types'
import { LEVELS } from '../core/mastery'
import { REGION_NAME, REGION_ORDER, useRepo } from './context'
import { Explore } from './Explore'

/** The plain list version of the world. The explorable map comes in build step 3. */
export function Atlas() {
  const repo = useRepo()
  const [open, setOpen] = useState<string | null>(null)
  const data = useLiveQuery(async () => {
    const places = await repo.db.place.orderBy('spine').toArray()
    const levels = await repo.levels()
    const unlocked = await repo.unlockedSet()
    const glows = new Map<string, number | null>()
    for (const p of places) glows.set(p.id, await repo.glow(p.id))
    return { places, levels, unlocked, glows }
  }, [repo])
  if (!data) return null
  if (open) return <PlaceDetail id={open} onBack={() => setOpen(null)} />

  return (
    <div className="atlas">
      <p className="lead">Twelve Spine stops, in seven regions. Brightness is how well you hold a place right now; the level never drops.</p>
      {REGION_ORDER.map((r) => {
        const ps = data.places.filter((p) => p.region === r)
        if (!ps.length) return null
        return (
          <section key={r} className="region">
            <h2><span className={`region-dot r-${r}`} /> {REGION_NAME[r]}</h2>
            <div className="tiles">
              {ps.map((p) => {
                const lvl = data.levels.get(p.id) ?? 0
                const glow = data.glows.get(p.id)
                const locked = !data.unlocked.has(p.id)
                return (
                  <button
                    key={p.id}
                    className={`tile lvl-${lvl} ${locked ? 'locked' : ''} r-${p.region}`}
                    style={{ ['--glow' as string]: glow ?? (lvl > 0 ? 0.4 : 0) }}
                    onClick={() => setOpen(p.id)}
                  >
                    <span className="spine-no">{p.spine}</span>
                    <span className="t">{p.title}</span>
                    <span className="lv">
                      {locked ? 'Locked · scout it' : LEVELS[lvl].name}
                      <span className="pips">{[1, 2, 3, 4, 5].map((n) => <i key={n} className={n <= lvl ? 'on' : ''} />)}</span>
                    </span>
                  </button>
                )
              })}
            </div>
          </section>
        )
      })}
    </div>
  )
}

function PlaceDetail({ id, onBack }: { id: string; onBack: () => void }) {
  const repo = useRepo()
  const [scouting, setScouting] = useState(false)
  const [editing, setEditing] = useState<string | null>(null)
  const data = useLiveQuery(async () => {
    const place = await repo.db.place.get(id)
    const items = await repo.db.item.where({ placeId: id }).toArray()
    const edges = await repo.db.edge.where({ to: id }).toArray()
    const prereqs = await repo.db.place.bulkGet(edges.map((e) => e.from))
    const levels = await repo.levels()
    const unlocked = await repo.unlockedSet()
    const guesses = await repo.db.guess.where({ placeId: id }).toArray()
    return { place, items, prereqs: prereqs.filter((p): p is Place => !!p), levels, unlocked, guesses }
  }, [repo, id])
  if (!data?.place) return null
  const { place, items, prereqs, levels, unlocked, guesses } = data
  const lvl = levels.get(id) ?? 0
  if (scouting) return <Explore place={place} scouting onDone={() => setScouting(false)} />

  return (
    <div className="card place">
      <button className="ghost small" onClick={onBack}>← Atlas</button>
      <div className="card-top">
        <span className={`region-chip r-${place.region}`}>{REGION_NAME[place.region]}</span>
        <span className={`ev ev-${place.evidence}`}>{place.evidence}</span>
        <span className="muted">Spine stop {place.spine} · {place.tier}</span>
      </div>
      <h1 className="place-title">{place.title}</h1>
      <p className="lead">{place.summary}</p>
      <p><strong>Level {lvl}: {LEVELS[lvl].name}</strong></p>
      {prereqs.length > 0 && (
        <p className="muted">
          Needs at Recalled: {prereqs.map((p) => `${p.title} (${LEVELS[levels.get(p.id) ?? 0].name})`).join(', ')}
        </p>
      )}
      {!unlocked.has(id) && (
        <div className="callout">
          This place is still in fog. You can scout it now: one guess-first question, no penalty.
          <div className="actions"><button className="primary" onClick={() => setScouting(true)}>Scout it</button></div>
        </div>
      )}
      {guesses.length > 0 && (
        <p className="muted small">Your guesses here: {guesses.map((g) => `"${g.text}"${g.wasCorrect === false ? ' (missed)' : ''}`).join(' · ')}</p>
      )}

      <h3>Cue cards</h3>
      <p className="muted small">Claude drafted these. Edit anything that does not match how you coach.</p>
      {items.map((it) => (editing === it.id ? (
        <CardEditor key={it.id} item={it} onClose={() => setEditing(null)} />
      ) : (
        <div key={it.id} className="mini-card">
          <p><strong>{it.prompt}</strong></p>
          <p>{it.answer}</p>
          <button className="ghost small" onClick={() => setEditing(it.id)}>Edit</button>
        </div>
      )))}
      {place.sourceNote && <p className="muted small">Source: {place.sourceNote}</p>}
    </div>
  )
}

function CardEditor({ item, onClose }: { item: Item; onClose: () => void }) {
  const repo = useRepo()
  const [prompt, setPrompt] = useState(item.prompt)
  const [answer, setAnswer] = useState(item.answer)
  const [hints, setHints] = useState<[string, string, string]>(item.hints)
  const save = async () => {
    await repo.db.item.update(item.id, { prompt, answer, hints })
    onClose()
  }
  return (
    <div className="mini-card editing">
      <label>Prompt<textarea rows={2} value={prompt} onChange={(e) => setPrompt(e.target.value)} /></label>
      <label>Answer<textarea rows={3} value={answer} onChange={(e) => setAnswer(e.target.value)} /></label>
      {hints.map((h, i) => (
        <label key={i}>Hint rung {i + 1}
          <input value={h} onChange={(e) => setHints(hints.map((x, j) => (j === i ? e.target.value : x)) as [string, string, string])} />
        </label>
      ))}
      <div className="actions">
        <button className="ghost" onClick={onClose}>Cancel</button>
        <button className="primary" onClick={save}>Save</button>
      </div>
    </div>
  )
}
