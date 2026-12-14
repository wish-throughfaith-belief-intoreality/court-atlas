import { useEffect, useState } from 'react'
import type { ReviewItem } from '../db/repo'
import { useRepo } from './context'
import { QuestionCard } from './Question'
import { swish } from './spark'

export function ReviewSession({ sound, onExit }: { sound: boolean; onExit: () => void }) {
  const repo = useRepo()
  const [queue, setQueue] = useState<ReviewItem[] | null>(null)
  const [i, setI] = useState(0)
  const [right, setRight] = useState(0)
  useEffect(() => {
    repo.reviewQueue().then(async (q) => {
      setQueue(q)
      if (q.length) await repo.db.session_log.add({ startedAt: new Date().toISOString(), kind: 'review' })
    })
  }, [repo])
  if (!queue) return null
  if (!queue.length || i >= queue.length)
    return (
      <div className="card moment">
        <h1>{queue.length ? 'Review done' : 'Nothing due'}</h1>
        <p className="lead">{queue.length ? `${right} of ${queue.length} right. The scheduler has spaced the next ones out.` : 'Your reviews are scheduled for later. Study a lesson, or take a test.'}</p>
        <button className="primary" onClick={onExit}>Back</button>
      </div>
    )
  const it = queue[i]
  return (
    <div className="review">
      <div className="progress">
        {queue.map((_, j) => <span key={j} className={`dot ${j < i ? 'done' : ''} ${j === i ? 'now' : ''}`} />)}
        <button className="ghost small" onClick={onExit}>End review</button>
      </div>
      <QuestionCard
        key={it.q.id + i}
        q={it.q}
        m={it.m}
        label={`Review ${i + 1} of ${queue.length}`}
        onDone={async (r) => {
          await repo.answerReview(it.q.id, r.correct, r.latencyMs)
          if (r.correct) { setRight(right + 1); if (sound) swish() }
          setI(i + 1)
        }}
      />
    </div>
  )
}
