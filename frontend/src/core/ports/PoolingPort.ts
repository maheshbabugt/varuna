import type { Pool, PoolMember } from '../domain/pooling'

export interface CreatePoolPayload {
  year: number
  members: Pick<PoolMember, 'shipId' | 'cbBefore'>[]
}

export interface PoolingPort {
  createPool(payload: CreatePoolPayload): Promise<Pool>
}


