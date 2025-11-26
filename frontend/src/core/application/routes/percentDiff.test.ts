import { describe, expect, it } from 'vitest'

function percentDiff(comparison: number, baseline: number): number {
  return ((comparison / baseline) - 1) * 100
}

describe('percentDiff formula', () => {
  it('computes percentage difference according to spec', () => {
    const baseline = 91.16
    const comparison = 89.3368
    const result = percentDiff(comparison, baseline)
    expect(result).toBeCloseTo(-2, 5)
  })
})


