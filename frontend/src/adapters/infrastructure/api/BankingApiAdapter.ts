import type { BankingPort } from '../../../core/ports/BankingPort'
import type { BankRecord, BankingOperationResult } from '../../../core/domain/banking'
import { apiClient } from './client'

export class BankingApiAdapter implements BankingPort {
  getBankRecords(shipId: string, year: number): Promise<BankRecord[]> {
    return apiClient.get('/banking/records', { shipId, year })
  }

  bankSurplus(shipId: string, year: number, amount: number): Promise<BankingOperationResult> {
    return apiClient.post('/banking/bank', { shipId, year, amount })
  }

  applyBanked(shipId: string, year: number, amount: number): Promise<BankingOperationResult> {
    return apiClient.post('/banking/apply', { shipId, year, amount })
  }
}


