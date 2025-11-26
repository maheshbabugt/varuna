import type { PoolsRepository } from '../../ports/PoolsRepository'
import type { PoolMember } from '../../domain/pooling'

export interface CreatePoolInputMember {
  shipId: string
  cbBefore: number
}

export interface CreatePoolResult {
  poolId: number
  year: number
  members: PoolMember[]
}

export async function createPool(
  repo: PoolsRepository,
  year: number,
  members: CreatePoolInputMember[]
): Promise<CreatePoolResult> {
  if (members.length === 0) {
    throw new Error('Pool must have at least one member')
  }

  const sumCb = members.reduce((sum, m) => sum + m.cbBefore, 0)
  if (sumCb < 0) {
    throw new Error('Sum of adjusted CB must be ≥ 0')
  }

  // Greedy allocation: start with cbAfter = cbBefore.
  const working = members.map((m) => ({
    shipId: m.shipId,
    cbBefore: m.cbBefore,
    cbAfter: m.cbBefore
  }))

  const surplus = working.filter((m) => m.cbBefore > 0).sort((a, b) => b.cbBefore - a.cbBefore)
  const deficits = working.filter((m) => m.cbBefore < 0)

  for (const s of surplus) {
    for (const d of deficits) {
      if (d.cbAfter >= 0) continue
      const transferable = Math.min(s.cbAfter, -d.cbAfter)
      if (transferable <= 0) continue
      s.cbAfter -= transferable
      d.cbAfter += transferable
    }
  }

  // Validation: deficit ship cannot exit worse; surplus cannot exit negative.
  for (const m of working) {
    if (m.cbBefore < 0 && m.cbAfter < m.cbBefore) {
      throw new Error('Deficit ship cannot exit worse than before pooling')
    }
    if (m.cbBefore > 0 && m.cbAfter < 0) {
      throw new Error('Surplus ship cannot exit negative after pooling')
    }
  }

  const pool = await repo.createPool(year)
  const poolMembers: PoolMember[] = working.map((m) => ({
    poolId: pool.id,
    shipId: m.shipId,
    cbBefore: m.cbBefore,
    cbAfter: m.cbAfter
  }))
  await repo.createPoolMembers(pool.id, poolMembers)

  return {
    poolId: pool.id,
    year,
    members: poolMembers
  }
}


