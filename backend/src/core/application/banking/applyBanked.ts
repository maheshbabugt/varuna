import type { BankingRepository } from '../../ports/BankingRepository'
import type { BankingOperationResult } from '../../domain/banking'

export async function applyBanked(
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
  const bankEntries = await repo.getBankEntries(shipId, year)
  const available = bankEntries.reduce((sum, b) => sum + b.amountGco2eq, 0)
  if (amount > available) {
    throw new Error('Cannot apply more than available banked surplus')
  }

  const cbBefore = compliance.cbGco2eq
  await repo.createBankEntry(shipId, year, -amount)
  const updated = await repo.updateShipCompliance(shipId, year, cbBefore + amount)

  return {
    cbBefore,
    applied: amount,
    cbAfter: updated.cbGco2eq
  }
}


