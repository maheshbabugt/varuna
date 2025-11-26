import type { BankEntry } from '../domain/banking'
import type { ShipCompliance } from '../domain/compliance'

export interface BankingRepository {
  getShipCompliance(shipId: string, year: number): Promise<ShipCompliance | null>
  updateShipCompliance(shipId: string, year: number, cbGco2eq: number): Promise<ShipCompliance>
  createBankEntry(shipId: string, year: number, amountGco2eq: number): Promise<BankEntry>
  getBankEntries(shipId: string, year: number): Promise<BankEntry[]>
}


