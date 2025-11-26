import type { Pool, PoolMember } from '../domain/pooling'

export interface PoolsRepository {
  createPool(year: number): Promise<Pool>
  createPoolMembers(poolId: number, members: PoolMember[]): Promise<void>
}


