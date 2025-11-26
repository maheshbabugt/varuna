export interface ComplianceBalanceSnapshot {
  shipId: string
  year: number
  cbBefore: number
  cbAfter: number
  applied: number
}

export interface AdjustedComplianceBalance {
  shipId: string
  year: number
  cbBefore: number
  cbAfter: number
}


