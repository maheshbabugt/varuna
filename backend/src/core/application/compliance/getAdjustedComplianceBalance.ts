import type { ComplianceRepository } from '../../ports/ComplianceRepository'
import type { ComplianceSnapshot } from '../../domain/compliance'

export async function getAdjustedComplianceBalance(
  repo: ComplianceRepository,
  shipId: string,
  year: number
): Promise<ComplianceSnapshot> {
  const compliance = await repo.getShipCompliance(shipId, year)
  if (!compliance) {
    throw new Error('No compliance record found for ship/year')
  }
  const bankEntries = await repo.getBankEntries(shipId, year)
  const totalAdjustments = bankEntries.reduce((sum, b) => sum + b.amountGco2eq, 0)

  return {
    shipId,
    year,
    cbBefore: compliance.cbGco2eq,
    applied: totalAdjustments,
    cbAfter: compliance.cbGco2eq + totalAdjustments
  }
}


