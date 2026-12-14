import { Rating } from 'ts-fsrs'

/** Review grading: a correct answer is Good (Easy if you mark it easy); a miss is Again. */
export function ratingFor(correct: boolean, easy = false): Rating {
  if (!correct) return Rating.Again
  return easy ? Rating.Easy : Rating.Good
}
