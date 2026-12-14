import { useLiveQuery } from 'dexie-react-hooks'
import { MODULES, PLANNED } from '../course'
import { REGION_NAME, type Tier } from '../course/types'
import { LEVELS, isOpen } from '../core/progress'
import { useRepo } from './context'

const TIERS: { id: Tier; name: string; blurb: string }[] = [
  { id: 'basics', name: 'Basics', blurb: 'The Spine: what you need to run a sound high school practice.' },
  { id: 'building', name: 'Building', blurb: 'Team concepts, schemes and the reads behind them.' },
  { id: 'complex', name: 'Complex', blurb: 'Systems, adjustments and season-level decisions.' },
]

export function CourseMap({ onOpen }: { onOpen: (id: string) => void }) {
  const repo = useRepo()
  const levels = useLiveQuery(() => repo.levels(), [repo])
  if (!levels) return null
  const passed = [...levels.values()].filter((l) => l >= 2).length
  const next = MODULES.find((m) => isOpen(m, levels) && (levels.get(m.id) ?? 0) < 2)
  return (
    <div className="course">
      <section className="hero card">
        <p className="eyebrow">Your coaching course</p>
        <h1>{passed} of {MODULES.length} modules passed</h1>
        {next ? (
          <>
            <p className="lead">Next up: <strong>Module {next.number}, {next.title}</strong></p>
            <button className="primary huge" onClick={() => onOpen(next.id)}>Continue <kbd>Enter</kbd></button>
          </>
        ) : <p className="lead">Every open module is passed. Review keeps them fresh.</p>}
      </section>
      {TIERS.map((t) => {
        const mods = MODULES.filter((m) => m.tier === t.id)
        const planned = PLANNED.filter((p) => p.tier === t.id)
        if (!mods.length && !planned.length) return null
        return (
          <section key={t.id} className="tier">
            <h2>{t.name}</h2>
            <p className="muted">{t.blurb}</p>
            <div className="tiles">
              {mods.map((m) => {
                const lvl = levels.get(m.id) ?? 0
                const open = isOpen(m, levels)
                return (
                  <button key={m.id} className={`tile lvl-${lvl} ${open ? '' : 'locked'} r-${m.region}`} onClick={() => onOpen(m.id)}>
                    <span className="tile-no">Module {m.number} · {REGION_NAME[m.region]}</span>
                    <span className="tile-t">{m.title}</span>
                    <span className="tile-lv">
                      {open ? LEVELS[lvl] : `Locked: pass ${m.prereqs.map((p) => MODULES.find((x) => x.id === p)?.number).join(', ')}`}
                      <span className="pips">{[1, 2, 3, 4, 5].map((n) => <i key={n} className={n <= lvl ? 'on' : ''} />)}</span>
                    </span>
                  </button>
                )
              })}
              {planned.map((p) => (
                <div key={p.title} className={`tile planned r-${p.region}`}>
                  <span className="tile-no">Planned · {REGION_NAME[p.region]}</span>
                  <span className="tile-t">{p.title}</span>
                  <span className="tile-lv">Being written from sources</span>
                </div>
              ))}
            </div>
          </section>
        )
      })}
    </div>
  )
}
