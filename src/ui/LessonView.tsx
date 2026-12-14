import { useEffect, useState } from 'react'
import { moduleById } from '../course'
import { KIND_NAME, LABEL_NAME, DATA_KIND_NAME } from '../course/types'
import { Floor } from '../floor/Floor'
import { useRepo } from './context'
import { QuestionCard } from './Question'
import { SourceRef } from './Sources'

/** A lesson: objective, what to read, key ideas, court scenes, then check questions. */
export function LessonView({ moduleId, index, onBack, onNext }: { moduleId: string; index: number; onBack: () => void; onNext: () => void }) {
  const repo = useRepo()
  const m = moduleById(moduleId)!
  const l = m.lessons[index]
  const [phase, setPhase] = useState<'learn' | 'check' | 'done'>('learn')
  const [qi, setQi] = useState(0)
  const [checks, setChecks] = useState<Record<string, boolean>>({})
  useEffect(() => { setPhase('learn'); setQi(0); setChecks({}); window.scrollTo(0, 0) }, [moduleId, index])

  const finishChecks = async (c: Record<string, boolean>) => {
    await repo.completeLesson(moduleId, index, c)
    setPhase('done')
  }

  return (
    <div className="lesson">
      <button className="ghost small" onClick={onBack}>← {m.title}</button>
      <p className="eyebrow">Module {m.number} · Lesson {index + 1} of {m.lessons.length}</p>
      <h1>{l.title}</h1>

      {phase === 'learn' && (
        <>
          <div className="card objective"><div className="label">You will be able to</div><p className="lead">{l.objective}</p></div>
          <div className="card">
            <h2>Read first</h2>
            <ul className="read">
              {l.read.map((r) => {
                const s = m.sources.find((x) => x.id === r.source)!
                return <li key={r.source}><span className={`kind k-${s.kind ?? 'article'}`}>{KIND_NAME[s.kind ?? 'article']}</span> <a href={s.url} target="_blank" rel="noopener noreferrer">{s.title}</a> <span className="muted">· {s.author}{r.note ? ` · ${r.note}` : ''}</span></li>
              })}
            </ul>
            <p className="muted small">Reading the source yourself is part of the lesson. The key ideas below are a summary, not a replacement.</p>
          </div>
          <div className="card">
            <h2>Key ideas</h2>
            <ol className="ideas">
              {l.ideas.map((it, i) => (
                <li key={i}>
                  <span className={`label-chip lb-${it.label}`}>{LABEL_NAME[it.label]}</span>
                  <p>{it.text}</p>
                  {it.sources.length > 0 && <p className="muted small">{it.sources.map((s, j) => <SourceRef key={s} m={m} id={s} sep={j > 0} />)}</p>}
                </li>
              ))}
            </ol>
            {l.note && <div className="callout">{l.note}</div>}
          </div>
          {l.data?.map((d, i) => (
            <div key={'d' + i} className="card data">
              <div className="data-head">
                <h2>By the numbers: {d.title}</h2>
                <span className={`label-chip dk-${d.kind}`}>{DATA_KIND_NAME[d.kind]}</span>
              </div>
              <p className="muted small">Sample: {d.sample}</p>
              <div className="table-wrap">
                <table>
                  <thead><tr>{d.columns.map((c) => <th key={c}>{c}</th>)}</tr></thead>
                  <tbody>{d.rows.map((r, ri) => <tr key={ri}>{r.map((v, ci) => <td key={ci}>{v}</td>)}</tr>)}</tbody>
                </table>
              </div>
              <h3>What it means for you</h3>
              <ul>{d.takeaways.map((t, ti) => <li key={ti}>{t}</li>)}</ul>
              {d.caveat && <div className="callout">Limits: {d.caveat}</div>}
              <p className="muted small">{d.sources.map((s, j) => <SourceRef key={s} m={m} id={s} sep={j > 0} />)}</p>
            </div>
          ))}
          {l.scenes?.map((sc, i) => (
            <div key={i} className="card scene">
              <h2>On the floor: {sc.title}</h2>
              <p>{sc.caption}</p>
              <Floor mode="lesson" {...sc.floor} />
            </div>
          ))}
          {l.coachIt && <div className="card"><h2>Coach it (optional)</h2><p>{l.coachIt}</p></div>}
          <div className="actions">
            <button className="primary huge" onClick={() => setPhase('check')}>Check yourself ({l.check.length} question{l.check.length === 1 ? '' : 's'})</button>
          </div>
        </>
      )}

      {phase === 'check' && (
        <QuestionCard
          key={l.check[qi].id}
          q={l.check[qi]}
          m={m}
          label={`Check ${qi + 1} of ${l.check.length} · not scored`}
          onDone={(r) => {
            const c = { ...checks, [l.check[qi].id]: r.correct }
            setChecks(c)
            if (qi + 1 < l.check.length) setQi(qi + 1)
            else finishChecks(c)
          }}
        />
      )}

      {phase === 'done' && (
        <div className="card moment">
          <h2>Lesson {index + 1} done</h2>
          <p>{Object.values(checks).filter(Boolean).length} of {l.check.length} checks right. These questions now come back in spaced review.</p>
          <div className="actions">
            <button onClick={onBack}>Back to the module</button>
            <button className="primary" onClick={onNext}>{index + 1 < m.lessons.length ? 'Next lesson' : 'Go to the test'} <kbd>Enter</kbd></button>
          </div>
        </div>
      )}
    </div>
  )
}
