import type { BankRecord, BankingOperationResult } from '../domain/banking'

export interface BankingPort {
  getBankRecords(shipId: string, year: number): Promise<BankRecord[]>
  bankSurplus(shipId: string, year: number, amount: number): Promise<BankingOperationResult>
  applyBanked(shipId: string, year: number, amount: number): Promise<BankingOperationResult>
}


