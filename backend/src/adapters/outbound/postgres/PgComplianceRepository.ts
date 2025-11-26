import type { ComplianceRepository } from '../../../core/ports/ComplianceRepository'
import type { Route } from '../../../core/domain/routes'
import type { ShipCompliance } from '../../../core/domain/compliance'
import type { BankEntry } from '../../../core/domain/banking'
import { db } from '../../../infrastructure/db/pool'

export class PgComplianceRepository implements ComplianceRepository {
  async findRoutesForShipYear(shipId: string, year: number): Promise<Route[]> {
    const result = await db.query(
      `SELECT id,
              route_id       AS "routeId",
              ship_id        AS "shipId",
              vessel_type    AS "vesselType",
              fuel_type      AS "fuelType",
              year,
              ghg_intensity  AS "ghgIntensity",
              fuel_consumption_t AS "fuelConsumptionTonnes",
              distance_km    AS "distanceKm",
              total_emissions_t AS "totalEmissionsTonnes",
              is_baseline    AS "isBaseline"
       FROM routes
       WHERE ship_id = $1 AND year = $2`,
      [shipId, year]
    )
    return result.rows
  }

  async upsertShipCompliance(
    shipId: string,
    year: number,
    cbGco2eq: number
  ): Promise<ShipCompliance> {
    const result = await db.query(
      `INSERT INTO ship_compliance (ship_id, year, cb_gco2eq)
       VALUES ($1, $2, $3)
       ON CONFLICT (ship_id, year)
       DO UPDATE SET cb_gco2eq = EXCLUDED.cb_gco2eq
       RETURNING id, ship_id AS "shipId", year, cb_gco2eq AS "cbGco2eq", created_at AS "createdAt"`,
      [shipId, year, cbGco2eq]
    )
    return result.rows[0]
  }

  async getShipCompliance(shipId: string, year: number): Promise<ShipCompliance | null> {
    const result = await db.query(
      `SELECT id,
              ship_id AS "shipId",
              year,
              cb_gco2eq AS "cbGco2eq",
              created_at AS "createdAt"
       FROM ship_compliance
       WHERE ship_id = $1 AND year = $2`,
      [shipId, year]
    )
    return result.rows[0] ?? null
  }

  async getBankEntries(shipId: string, year: number): Promise<BankEntry[]> {
    const result = await db.query(
      `SELECT id,
              ship_id AS "shipId",
              year,
              amount_gco2eq AS "amountGco2eq",
              created_at AS "createdAt"
       FROM bank_entries
       WHERE ship_id = $1 AND year = $2
       ORDER BY created_at ASC`,
      [shipId, year]
    )
    return result.rows
  }
}


