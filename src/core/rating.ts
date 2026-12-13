import { Rating } from 'ts-fsrs'

/**
 * Hint ladder rung -> FSRS rating (blueprint table).
 * This mapping is a starting guess, not a validated rule: tune it from logs.
 *
 * rung 0, correct      -> Good (Easy if you said it was easy)
 * rung 1-2, correct    -> Hard
 * rung 3-4, or missed  -> Again
 */
export function ratingFor(rung: number, correct: boolean, easy = false): Rating {
  if (!correct || rung >= 3) return Rating.Again
  if (rung >= 1) return Rating.Hard
  return easy ? Rating.Easy : Rating.Good
}

export const RATING_NAME: Record<number, string> = {
  [Rating.Again]: 'Again',
  [Rating.Hard]: 'Hard',
  [Rating.Good]: 'Good',
  [Rating.Easy]: 'Easy',
}
