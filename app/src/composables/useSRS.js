// SM-2 spaced repetition scheduling.
// SRS state is kept per (itemId, skill) pair — knowing a word while
// reading doesn't mean you can recall it while writing/listening/speaking.

const MIN_EASE_FACTOR = 1.3
const DAY_MS = 24 * 60 * 60 * 1000

/** Quality ratings shown to the user, mapped to the SM-2 0-5 scale. */
export const RATING = {
  AGAIN: 0,
  HARD: 3,
  GOOD: 4,
  EASY: 5,
}

export function srsRecordId(itemId, skill) {
  return `${itemId}::${skill}`
}

export function createSRSRecord(itemId, skill) {
  return {
    id: srsRecordId(itemId, skill),
    itemId,
    skill,
    box: 0,
    intervalDays: 0,
    easeFactor: 2.5,
    nextReview: new Date().toISOString(),
  }
}

/**
 * Apply an SM-2 review outcome to a record and return the updated record.
 * Does not mutate the input.
 */
export function reviewItem(record, quality, now = new Date()) {
  const isCorrect = quality >= RATING.HARD

  let { box, easeFactor, intervalDays } = record

  if (!isCorrect) {
    box = 0
    intervalDays = 1
  } else {
    if (box === 0) {
      intervalDays = 1
    } else if (box === 1) {
      intervalDays = 6
    } else {
      intervalDays = Math.round(intervalDays * easeFactor)
    }
    box += 1
  }

  easeFactor = Math.max(
    MIN_EASE_FACTOR,
    easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))
  )

  const nextReview = new Date(now.getTime() + intervalDays * DAY_MS)

  return {
    ...record,
    box,
    intervalDays,
    easeFactor,
    nextReview: nextReview.toISOString(),
  }
}

export function isDue(record, now = new Date()) {
  return new Date(record.nextReview).getTime() <= now.getTime()
}
