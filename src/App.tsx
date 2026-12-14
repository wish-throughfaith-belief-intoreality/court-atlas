import { useEffect, useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { repo, RepoContext } from './ui/context'
import { CourseMap } from './ui/CourseMap'
import { ModulePage } from './ui/ModulePage'
import { LessonView } from './ui/LessonView'
import { TestRunner } from './ui/TestRunner'
import { ReviewSession } from './ui/ReviewSession'
import { Progress } from './ui/Progress'
import { FloorPage } from './ui/FloorPage'
import { BoardPage } from './board/BoardPage'
import { Settings } from './ui/Settings'
import { moduleById } from './course'

type Tab = 'course' | 'review' | 'board' | 'floor' | 'progress' | 'settings'
type View =
  | { at: 'map' }
  | { at: 'module'; id: string }
  | { at: 'lesson'; id: string; i: number }
  | { at: 'test'; id: string }
  | { at: 'practice'; id: string }

const TABS: { id: Tab; label: string }[] = [
  { id: 'course', label: 'Course' },
  { id: 'review', label: 'Review' },
  { id: 'board', label: "Coach's Board" },
  { id: 'floor', label: 'The Floor' },
  { id: 'progress', label: 'Progress' },
  { id: 'settings', label: 'Settings' },
]

export default function App() {
  const [ready, setReady] = useState(false)
  const [tab, setTab] = useState<Tab>('course')
  const [view, setView] = useState<View>({ at: 'map' })
  const [reviewing, setReviewing] = useState(false)
  const settings = useLiveQuery(() => (ready ? repo.settings() : undefined), [ready])
  const due = useLiveQuery(() => (ready ? repo.reviewQueue().then((q) => q.length) : 0), [ready, tab, view, reviewing])

  useEffect(() => { repo.init().then(() => setReady(true)) }, [])
  useEffect(() => { window.scrollTo(0, 0) }, [view, tab])
  if (!ready) return <div className="boot">Court Atlas</div>
  const sound = settings?.sound ?? true
  const busy = view.at === 'test' || view.at === 'practice' || reviewing

  let body
  if (tab === 'course') {
    if (view.at === 'map') body = <CourseMap onOpen={(id) => setView({ at: 'module', id })} />
    else if (view.at === 'module')
      body = <ModulePage id={view.id} onBack={() => setView({ at: 'map' })} onLesson={(i) => setView({ at: 'lesson', id: view.id, i })} onTest={() => setView({ at: 'test', id: view.id })} onPractice={() => setView({ at: 'practice', id: view.id })} />
    else if (view.at === 'lesson') {
      const m = moduleById(view.id)!
      body = (
        <LessonView
          moduleId={view.id} index={view.i}
          onBack={() => setView({ at: 'module', id: view.id })}
          onNext={() => setView(view.i + 1 < m.lessons.length ? { at: 'lesson', id: view.id, i: view.i + 1 } : { at: 'test', id: view.id })}
        />
      )
    } else body = <TestRunner moduleId={view.id} sound={sound} practice={view.at === 'practice'} onExit={() => setView({ at: 'module', id: view.id })} onLesson={(i) => setView({ at: 'lesson', id: view.id, i })} />
  } else if (tab === 'review') {
    body = reviewing ? <ReviewSession sound={sound} onExit={() => setReviewing(false)} /> : (
      <div className="card hero">
        <p className="eyebrow">Spaced review</p>
        <h1>{due ? `${due} question${due === 1 ? '' : 's'} due` : 'Nothing due'}</h1>
        <p className="lead">Check questions join review when you finish a lesson; test questions join after you take a test. FSRS brings each one back just before you would forget it.</p>
        <button className="primary huge" disabled={!due} onClick={() => setReviewing(true)}>Start review <kbd>Enter</kbd></button>
      </div>
    )
  } else if (tab === 'board') body = <BoardPage sound={sound} />
  else if (tab === 'floor') body = <FloorPage />
  else if (tab === 'progress') body = <Progress />
  else body = <Settings />

  return (
    <RepoContext.Provider value={repo}>
      <header className="top">
        <div className="brand" aria-label="Court Atlas">
          <svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true">
            <circle cx="16" cy="16" r="14" className="b" />
            <path d="M2 16h28M16 2v28M6 6c6 5 6 15 0 20M26 6c-6 5-6 15 0 20" className="l" />
          </svg>
          <span>Court Atlas</span>
        </div>
        {!busy && (
          <nav>
            {TABS.map((t) => (
              <button key={t.id} className={tab === t.id ? 'on' : ''} onClick={() => { setTab(t.id); if (t.id === 'course') setView({ at: 'map' }) }}>
                {t.label}{t.id === 'review' && due ? <span className="badge">{due}</span> : null}
              </button>
            ))}
          </nav>
        )}
      </header>
      <main className={tab === 'floor' || tab === 'board' ? 'wide' : ''}>{body}</main>
    </RepoContext.Provider>
  )
}
