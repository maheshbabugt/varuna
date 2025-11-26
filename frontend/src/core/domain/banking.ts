export interface BankRecord {
  id: string
  shipId: string
  year: number
  amount: number
  createdAt: string
}

export interface BankingOperationResult {
  cbBefore: number
  applied: number
  cbAfter: number
}


