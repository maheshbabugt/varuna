import type { CompliancePort } from '../../../core/ports/CompliancePort'
import type {
  AdjustedComplianceBalance,
  ComplianceBalanceSnapshot
} from '../../../core/domain/compliance'
import { apiClient } from './client'

export class ComplianceApiAdapter implements CompliancePort {
  getComplianceBalance(shipId: string, year: number): Promise<ComplianceBalanceSnapshot> {
    return apiClient.get('/compliance/cb', { shipId, year })
  }

  getAdjustedComplianceBalance(shipId: string, year: number): Promise<AdjustedComplianceBalance> {
    return apiClient.get('/compliance/adjusted-cb', { shipId, year })
  }
}


