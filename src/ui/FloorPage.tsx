import { Floor } from '../floor/Floor'

/** The full Floor, as you built it: every set, scheme and coverage. */
export function FloorPage() {
  return (
    <div className="floor-page">
      <p className="lead">Your tactics board, with every offensive set, defensive scheme and ball-screen coverage. Lessons use the same board.</p>
      <div className="floor-frame"><Floor mode="full" /></div>
    </div>
  )
}
