export interface FloorBeat {
  off: [number, number][]
  ball: [number, number]
  act?: string
  note?: string
  types?: Record<number, string>
  pass?: string
  screener?: number
}
export interface FloorSet {
  id: string
  name: string
  desc: string
  beats: FloorBeat[]
}
export interface FloorOptions {
  mode?: 'full' | 'lesson' | 'quiz'
  set?: string
  scheme?: 'man' | 'nomid' | 'weak' | 'z23' | 'z131' | 'box1'
  coverage?: 'drop' | 'level' | 'hedge' | 'switch' | 'blitz' | 'ice'
  beat?: number
  sets?: FloorSet[]
  locked?: boolean
  quiz?: { hide: number; onAnswer?: (metres: number, target: { x: number; y: number }) => void }
}
export interface FloorHandle {
  destroy(): void
  answer(): { x: number; y: number } | null
  /** Every set (built in plus opts.sets) with the solved defense for each beat. */
  library(schemeId?: string): (FloorSet & { beats: (FloorBeat & { def: [number, number][] })[] })[]
}
export function createFloor(host: HTMLElement, opts?: FloorOptions): FloorHandle
