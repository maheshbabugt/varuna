import type { PoolsRepository } from '../../../core/ports/PoolsRepository'
import type { Pool, PoolMember } from '../../../core/domain/pooling'
import { db } from '../../../infrastructure/db/pool'

export class PgPoolsRepository implements PoolsRepository {
  async createPool(year: number): Promise<Pool> {
    const result = await db.query(
      `INSERT INTO pools (year)
       VALUES ($1)
       RETURNING id, year, created_at AS "createdAt"`,
      [year]
    )
    return result.rows[0]
  }

  async createPoolMembers(poolId: number, members: PoolMember[]): Promise<void> {
    const values: unknown[] = []
    const valueStrings: string[] = []
    members.forEach((m, index) => {
      const offset = index * 4
      valueStrings.push(`($${offset + 1}, $${offset + 2}, $${offset + 3}, $${offset + 4})`)
      values.push(poolId, m.shipId, m.cbBefore, m.cbAfter)
    })
    await db.query(
      `INSERT INTO pool_members (pool_id, ship_id, cb_before, cb_after)
       VALUES ${valueStrings.join(', ')}`,
      values
    )
  }
}


