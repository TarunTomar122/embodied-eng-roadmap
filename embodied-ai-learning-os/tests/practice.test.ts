import { describe, expect, it } from 'vitest'
import { generatePracticeVariant, nextReviewDate } from '../src/lib/practice'

describe('practice variants', () => {
  it('is deterministic for the same lesson and seed', () => {
    expect(generatePracticeVariant(2, 42)).toEqual(generatePracticeVariant(2, 42))
  })

  it('varies when the seed changes', () => {
    expect(generatePracticeVariant(1, 42).prompt).not.toEqual(generatePracticeVariant(1, 43).prompt)
  })

  it('schedules more confident correct work further out', () => {
    expect(nextReviewDate(5, true, new Date('2026-07-17'))).toBe('2026-07-31')
    expect(nextReviewDate(1, false, new Date('2026-07-17'))).toBe('2026-07-18')
  })
})
