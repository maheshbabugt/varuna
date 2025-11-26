import type { BankingRepository } from '../../../core/ports/BankingRepository'
import type { ShipCompliance } from '../../../core/domain/compliance'
import type { BankEntry } from '../../../core/domain/banking'
import { db } from '../../../infrastructure/db/pool'

export class PgBankingRepository implements BankingRepository {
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

  async updateShipCompliance(
    shipId: string,
    year: number,
    cbGco2eq: number
  ): Promise<ShipCompliance> {
    const result = await db.query(
      `UPDATE ship_compliance
       SET cb_gco2eq = $3
       WHERE ship_id = $1 AND year = $2
       RETURNING id,
                 ship_id AS "shipId",
                 year,
                 cb_gco2eq AS "cbGco2eq",
                 created_at AS "createdAt"`,
      [shipId, year, cbGco2eq]
    )
    return result.rows[0]
  }

  async createBankEntry(shipId: string, year: number, amountGco2eq: number): Promise<BankEntry> {
    const result = await db.query(
      `INSERT INTO bank_entries (ship_id, year, amount_gco2eq)
       VALUES ($1, $2, $3)
       RETURNING id,
                 ship_id AS "shipId",
                 year,
                 amount_gco2eq AS "amountGco2eq",
                 created_at AS "createdAt"`,
      [shipId, year, amountGco2eq]
    )
    return result.rows[0]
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


