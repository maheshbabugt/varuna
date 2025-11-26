import type { AdjustedComplianceBalance, ComplianceBalanceSnapshot } from '../domain/compliance'

export interface CompliancePort {
  getComplianceBalance(shipId: string, year: number): Promise<ComplianceBalanceSnapshot>
  getAdjustedComplianceBalance(shipId: string, year: number): Promise<AdjustedComplianceBalance>
}


