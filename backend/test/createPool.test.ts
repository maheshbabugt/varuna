import { describe, it, expect } from 'vitest'
import { createPool } from '../src/core/application/pooling/createPool'
import type { PoolsRepository } from '../src/core/ports/PoolsRepository'

describe('createPool', () => {
  it('respects sum ≥ 0 and allocation constraints', async () => {
    const mockRepo: PoolsRepository = {
      createPool: async (year) => ({ id: 1, year, createdAt: new Date() }),
      createPoolMembers: async () => {}
    }

    const result = await createPool(mockRepo, 2025, [
      { shipId: 'SHIP-A', cbBefore: 1_000_000 },
      { shipId: 'SHIP-B', cbBefore: -600_000 }
    ])

    const memberA = result.members.find((m) => m.shipId === 'SHIP-A')!
    const memberB = result.members.find((m) => m.shipId === 'SHIP-B')!

    expect(memberB.cbAfter).toBeGreaterThan(memberB.cbBefore)
    expect(memberA.cbAfter).toBeGreaterThanOrEqual(0)
  })
})
