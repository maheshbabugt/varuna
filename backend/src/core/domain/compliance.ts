export interface ShipCompliance {
  id: number
  shipId: string
  year: number
  cbGco2eq: number
  createdAt: Date
}

export interface ComplianceSnapshot {
  shipId: string
  year: number
  cbBefore: number
  cbAfter: number
  applied: number
}


