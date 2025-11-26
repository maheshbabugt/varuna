import type { ShipCompliance } from '../domain/compliance'
import type { Route } from '../domain/routes'
import type { BankEntry } from '../domain/banking'

export interface ComplianceRepository {
  findRoutesForShipYear(shipId: string, year: number): Promise<Route[]>
  upsertShipCompliance(shipId: string, year: number, cbGco2eq: number): Promise<ShipCompliance>
  getShipCompliance(shipId: string, year: number): Promise<ShipCompliance | null>
  getBankEntries(shipId: string, year: number): Promise<BankEntry[]>
}


