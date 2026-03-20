export type ReviewInput = {
  accuracy: number
  currentInterval: number
  easeFactor: number
  repetitions: number
}

export type ReviewResult = {
  nextInterval: number
  newEaseFactor: number
  newRepetitions: number
}

export function calculateNextReview({
  accuracy,
  currentInterval,
  easeFactor,
  repetitions,
}: ReviewInput): ReviewResult {
  const q = accuracy >= 85 ? 5 : accuracy >= 70 ? 3 : 1

  if (q < 3) {
    return {
      nextInterval: 1,
      newEaseFactor: easeFactor,
      newRepetitions: 0,
    }
  }

  const newEaseFactor = Math.max(
    1.3,
    easeFactor + 0.1 - (5 - q) * (0.08 + (5 - q) * 0.02),
  )

  const nextInterval =
    repetitions === 0 ? 1 : repetitions === 1 ? 3 : Math.round(currentInterval * newEaseFactor)

  return {
    nextInterval,
    newEaseFactor,
    newRepetitions: repetitions + 1,
  }
}
