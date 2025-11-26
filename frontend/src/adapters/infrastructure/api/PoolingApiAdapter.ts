import type { Pool } from '../../../core/domain/pooling'
import type { CreatePoolPayload, PoolingPort } from '../../../core/ports/PoolingPort'
import { apiClient } from './client'

export class PoolingApiAdapter implements PoolingPort {
  createPool(payload: CreatePoolPayload): Promise<Pool> {
    return apiClient.post('/pools', payload)
  }
}


