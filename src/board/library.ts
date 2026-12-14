// Every Floor set the course uses, as editable plays with the man-to-man
// defense solved by The Floor for each beat.
import { createFloor } from '../floor/engine'
import { SPAIN, CHICAGO, FLOPPY } from '../course/modules/m12-named-sets'
import { ELEVATOR, ELEVATOR_DECOY } from '../course/modules/m14-elevator'
import { BOX_STS, SLOB } from '../course/modules/m15-inbounds'
import { playFromSet, type LibSet, type Play } from './model'

let cache: LibSet[] | null = null

export function courseSets(): LibSet[] {
  if (cache) return cache
  const host = document.createElement('div')
  const h = createFloor(host, { mode: 'lesson', scheme: 'man', sets: [SPAIN, CHICAGO, FLOPPY, ELEVATOR, ELEVATOR_DECOY, BOX_STS, SLOB] })
  cache = h.library('man') as LibSet[]
  h.destroy()
  return cache
}

export const setKey = (id: string) => 'set-' + id
export const playKey = (p: Play) => (p.id != null ? 'play-' + p.id : null)

export function playForKey(key: string, mine: Play[]): Play | null {
  if (key.startsWith('set-')) {
    const s = courseSets().find((x) => 'set-' + x.id === key)
    return s ? playFromSet(s) : null
  }
  const id = Number(key.slice(5))
  return mine.find((p) => p.id === id) ?? null
}
