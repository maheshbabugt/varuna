import type { BankingRepository } from '../../ports/BankingRepository'
import type { BankingOperationResult } from '../../domain/banking'

export async function bankSurplus(
  repo: BankingRepository,
  shipId: string,
  year: number,
  amount: number
): Promise<BankingOperationResult> {
  if (amount <= 0) {
    throw new Error('Amount must be positive')
  }
  const compliance = await repo.getShipCompliance(shipId, year)
  if (!compliance) {
    throw new Error('No compliance record found for ship/year')
  }
  const cbBefore = compliance.cbGco2eq
  if (cbBefore <= 0) {
    throw new Error('Cannot bank when CB is non-positive')
  }
  if (amount > cbBefore) {
    throw new Error('Cannot bank more than current CB')
  }

  await repo.createBankEntry(shipId, year, amount)
  const updated = await repo.updateShipCompliance(shipId, year, cbBefore - amount)

  return {
    cbBefore,
    applied: amount,
    cbAfter: updated.cbGco2eq
  }
}


