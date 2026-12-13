import { useLiveQuery } from 'dexie-react-hooks'
import { useEffect, useState } from 'react'
import type { Settings as S } from '../core/types'
import { isoDate } from '../core/week'
import { useRepo } from './context'

export function Settings() {
  const repo = useRepo()
  const s = useLiveQuery(() => repo.settings(), [repo])
  const [msg, setMsg] = useState<string | null>(null)
  const [persisted, setPersisted] = useState<boolean | null>(null)
  useEffect(() => {
    navigator.storage?.persisted?.().then(setPersisted)
  }, [])
  if (!s) return null
  const set = (patch: Partial<S>) => repo.saveSettings(patch)

  const exportFile = async () => {
    const data = await repo.exportAll()
    const blob = new Blob([JSON.stringify(data, null, 1)], { type: 'application/json' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `court-atlas-${isoDate(new Date())}.json`
    a.click()
    URL.revokeObjectURL(a.href)
    await repo.db.meta.put({ key: 'lastExport', value: new Date().toISOString() })
    setMsg('Exported. Keep the file somewhere safe, such as a cloud folder.')
  }
  const importFile = async (f: File) => {
    try {
      const data = JSON.parse(await f.text())
      if (!window.confirm('Replace everything in this browser with the contents of this file?')) return
      await repo.importAll(data)
      setMsg('Imported.')
    } catch (e) {
      setMsg(e instanceof Error ? e.message : 'Import failed.')
    }
  }

  return (
    <div className="settings">
      <div className="card">
        <h1>Your data</h1>
        <p>Everything lives in this browser on this laptop. Clearing browser data would erase it, so export now and then.</p>
        <div className="actions">
          <button className="primary" onClick={exportFile}>Export everything</button>
          <label className="button">Import a file<input type="file" accept="application/json" hidden onChange={(e) => e.target.files?.[0] && importFile(e.target.files[0])} /></label>
        </div>
        {persisted === false && (
          <p className="muted small">
            The browser may clear this data under storage pressure.{' '}
            <button className="link" onClick={async () => setPersisted((await navigator.storage.persist?.()) ?? false)}>Ask it to keep it</button>
          </p>
        )}
        {persisted && <p className="muted small">The browser has agreed to keep this data.</p>}
        {msg && <p role="status">{msg}</p>}
      </div>

      <div className="card">
        <h2>Tuning</h2>
        <div className="grid">
          <label>Target recall rate<input type="number" step={0.01} min={0.7} max={0.97} value={s.requestRetention} onChange={(e) => set({ requestRetention: Number(e.target.value) })} />
            <span className="muted small">0.9 is the ts-fsrs default. Lower means fewer reviews and more forgetting.</span></label>
          <label>Most recalls per warm-up<input type="number" min={3} max={30} value={s.warmupMax} onChange={(e) => set({ warmupMax: Number(e.target.value) })} /></label>
          <label>Daily cap on recalls<input type="number" min={5} max={200} value={s.overdueCapPerDay} onChange={(e) => set({ overdueCapPerDay: Number(e.target.value) })} />
            <span className="muted small">After a missed week, overdue recalls spread out instead of piling into one day.</span></label>
          <label>New places per session<input type="number" min={0} max={3} value={s.newPerSession} onChange={(e) => set({ newPerSession: Number(e.target.value) })} /></label>
          <label>Weekly session target<input type="number" min={1} max={14} value={s.weeklyTarget} onChange={(e) => set({ weeklyTarget: Number(e.target.value) })} /></label>
          <label className="check"><input type="checkbox" checked={s.sound} onChange={(e) => set({ sound: e.target.checked })} /> Sound on correct recalls</label>
          <label className="check"><input type="checkbox" checked={s.twoMinuteDefault} onChange={(e) => set({ twoMinuteDefault: e.target.checked })} /> Enter starts two-minute mode</label>
        </div>
      </div>
    </div>
  )
}
