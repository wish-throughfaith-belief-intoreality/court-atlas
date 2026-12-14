import { useEffect, useRef, useState } from 'react'
import type { Anim } from './Court'

const reduce = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Runs steps from..to (exclusive end) at speed, one step per `ms`.
 * Calls onStep(k) as each step finishes. Returns the current animation frame or null.
 */
export function usePlayback(onStep: (k: number) => void) {
  const [anim, setAnim] = useState<Anim | null>(null)
  const run = useRef<{ from: number; to: number; ms: number; t0: number; raf: number } | null>(null)
  const cb = useRef(onStep)
  cb.current = onStep

  const stop = () => {
    if (run.current) cancelAnimationFrame(run.current.raf)
    run.current = null
    setAnim(null)
  }

  const start = (from: number, to: number, ms = 1500) => {
    stop()
    if (to <= from) return
    if (reduce) { cb.current(to); return }
    const r = { from, to, ms, t0: performance.now(), raf: 0 }
    run.current = r
    let done = from
    const tick = (now: number) => {
      if (run.current !== r) return
      const el = (now - r.t0) / r.ms
      const k = Math.min(r.to - 1, r.from + Math.floor(el))
      while (done < k) { done++; cb.current(done) }
      if (el >= r.to - r.from) { run.current = null; setAnim(null); cb.current(r.to); return }
      setAnim({ k, u: el - (k - r.from) })
      r.raf = requestAnimationFrame(tick)
    }
    r.raf = requestAnimationFrame(tick)
  }

  useEffect(() => () => { if (run.current) cancelAnimationFrame(run.current.raf) }, [])
  return { anim, start, stop, playing: !!anim }
}
