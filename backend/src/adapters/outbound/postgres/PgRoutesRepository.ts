import type { RoutesRepository } from '../../../core/ports/RoutesRepository'
import type { Route } from '../../../core/domain/routes'
import { db } from '../../../infrastructure/db/pool'

export class PgRoutesRepository implements RoutesRepository {
  async findAll(): Promise<Route[]> {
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
       ORDER BY id`
    )
    return result.rows
  }

  async findById(id: number): Promise<Route | null> {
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
       WHERE id = $1`,
      [id]
    )
    return result.rows[0] ?? null
  }

  async clearBaseline(): Promise<void> {
    await db.query('UPDATE routes SET is_baseline = false WHERE is_baseline = true')
  }

  async setBaseline(id: number): Promise<void> {
    await db.query('UPDATE routes SET is_baseline = true WHERE id = $1', [id])
  }
}


