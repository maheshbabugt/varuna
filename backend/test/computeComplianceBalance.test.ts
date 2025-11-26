import { describe, it, expect } from 'vitest'
import { computeComplianceBalance } from '../src/core/application/compliance/computeComplianceBalance'
import type { ComplianceRepository } from '../src/core/ports/ComplianceRepository'

const TARGET_INTENSITY_2025 = 89.3368
const ENERGY_PER_TONNE_MJ = 41_000

describe('computeComplianceBalance', () => {
  it('computes CB according to FuelEU formula', async () => {
    const mockRepo: ComplianceRepository = {
      findRoutesForShipYear: async () => [
        {
          id: 1,
          routeId: 'R001',
          shipId: 'SHIP-001',
          vesselType: 'Container',
          fuelType: 'HFO',
          year: 2025,
          ghgIntensity: 91.16,
          fuelConsumptionTonnes: 5000,
          distanceKm: 12000,
          totalEmissionsTonnes: 4500,
          isBaseline: true
        }
      ],
      upsertShipCompliance: async (_shipId, _year, cbGco2eq) => ({
        id: 1,
        shipId: 'SHIP-001',
        year: 2025,
        cbGco2eq,
        createdAt: new Date()
      }),
      getShipCompliance: async () => null,
      getBankEntries: async () => []
    }

    const snapshot = await computeComplianceBalance(mockRepo, 'SHIP-001', 2025)

    const energy = 5000 * ENERGY_PER_TONNE_MJ
    const expectedCb = (TARGET_INTENSITY_2025 - 91.16) * energy

    expect(snapshot.cbBefore).toBeCloseTo(expectedCb, 5)
    expect(snapshot.cbAfter).toBeCloseTo(expectedCb, 5)
  })
})
