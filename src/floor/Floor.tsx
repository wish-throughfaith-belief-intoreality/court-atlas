import { useEffect, useRef } from 'react'
import { createFloor, type FloorOptions } from './engine'

/** React wrapper for The Floor. Re-creates the board when `config` changes. */
export function Floor(props: FloorOptions & { className?: string }) {
  const host = useRef<HTMLDivElement>(null)
  const { className, ...opts } = props
  const key = JSON.stringify({ ...opts, quiz: opts.quiz ? { hide: opts.quiz.hide } : undefined })
  const onAnswer = useRef(opts.quiz?.onAnswer)
  onAnswer.current = opts.quiz?.onAnswer
  useEffect(() => {
    if (!host.current) return
    const h = createFloor(host.current, {
      ...opts,
      quiz: opts.quiz ? { hide: opts.quiz.hide, onAnswer: (m, t) => onAnswer.current?.(m, t) } : undefined,
    })
    return () => h.destroy()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])
  return <div ref={host} className={className ?? 'floor-host'} />
}
