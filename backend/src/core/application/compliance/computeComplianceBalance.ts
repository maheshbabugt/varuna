import type { ComplianceRepository } from '../../ports/ComplianceRepository'
import type { ComplianceSnapshot } from '../../domain/compliance'

const TARGET_INTENSITY_2025 = 89.3368 // gCO2e/MJ
const ENERGY_PER_TONNE_MJ = 41_000

export async function computeComplianceBalance(
  repo: ComplianceRepository,
  shipId: string,
  year: number
): Promise<ComplianceSnapshot> {
  const routes = await repo.findRoutesForShipYear(shipId, year)
  if (routes.length === 0) {
    throw new Error('No routes found for ship/year')
  }

  const totalEnergy = routes.reduce(
    (sum, r) => sum + r.fuelConsumptionTonnes * ENERGY_PER_TONNE_MJ,
    0
  )

  if (totalEnergy === 0) {
    throw new Error('Total energy in scope is zero')
  }

  const weightedIntensitySum = routes.reduce(
    (sum, r) => sum + r.ghgIntensity * r.fuelConsumptionTonnes * ENERGY_PER_TONNE_MJ,
    0
  )

  const actualIntensity = weightedIntensitySum / totalEnergy
  const cb = (TARGET_INTENSITY_2025 - actualIntensity) * totalEnergy

  const record = await repo.upsertShipCompliance(shipId, year, cb)
  const bankEntries = await repo.getBankEntries(shipId, year)
  const totalAdjustments = bankEntries.reduce((sum, b) => sum + b.amountGco2eq, 0)

  return {
    shipId,
    year,
    cbBefore: record.cbGco2eq,
    applied: totalAdjustments,
    cbAfter: record.cbGco2eq + totalAdjustments
  }
}


