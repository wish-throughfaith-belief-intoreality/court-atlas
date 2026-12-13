import { useEffect, useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import { repo, RepoContext } from './ui/context'
import { Today } from './ui/Today'
import { Session } from './ui/Session'
import { Atlas } from './ui/Atlas'
import { Practice } from './ui/Practice'
import { Journal } from './ui/Journal'
import { Settings } from './ui/Settings'

type Tab = 'today' | 'atlas' | 'practice' | 'journal' | 'settings'
const TABS: { id: Tab; label: string }[] = [
  { id: 'today', label: 'Today' },
  { id: 'atlas', label: 'Atlas' },
  { id: 'practice', label: 'Practice' },
  { id: 'journal', label: 'Journal' },
  { id: 'settings', label: 'Settings' },
]

export default function App() {
  const [ready, setReady] = useState(false)
  const [tab, setTab] = useState<Tab>('today')
  const [session, setSession] = useState<null | 'full' | 'two_minute'>(null)
  const settings = useLiveQuery(() => (ready ? repo.settings() : undefined), [ready])

  useEffect(() => {
    repo.init().then(() => setReady(true))
  }, [])

  if (!ready) return <div className="boot">Court Atlas</div>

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
        {!session && (
          <nav>
            {TABS.map((t) => (
              <button key={t.id} className={tab === t.id ? 'on' : ''} onClick={() => setTab(t.id)}>{t.label}</button>
            ))}
          </nav>
        )}
      </header>
      <main>
        {session ? (
          <Session mode={session} sound={settings?.sound ?? true} onExit={() => setSession(null)} />
        ) : tab === 'today' ? (
          <Today onStart={setSession} />
        ) : tab === 'atlas' ? (
          <Atlas />
        ) : tab === 'practice' ? (
          <Practice />
        ) : tab === 'journal' ? (
          <Journal />
        ) : (
          <Settings />
        )}
      </main>
    </RepoContext.Provider>
  )
}
