import { Router } from 'express'
import { PgComplianceRepository } from '../../outbound/postgres/PgComplianceRepository'
import { computeComplianceBalance } from '../../../core/application/compliance/computeComplianceBalance'
import { getAdjustedComplianceBalance } from '../../../core/application/compliance/getAdjustedComplianceBalance'

const repo = new PgComplianceRepository()

export const complianceRouter = Router()

complianceRouter.get('/cb', async (req, res, next) => {
  try {
    const shipId = String(req.query.shipId ?? '')
    const year = Number.parseInt(String(req.query.year ?? ''), 10)
    if (!shipId || Number.isNaN(year)) {
      res.status(400).json({ error: 'shipId and year are required' })
      return
    }
    const snapshot = await computeComplianceBalance(repo, shipId, year)
    res.json(snapshot)
  } catch (err) {
    next(err)
  }
})

complianceRouter.get('/adjusted-cb', async (req, res, next) => {
  try {
    const shipId = String(req.query.shipId ?? '')
    const year = Number.parseInt(String(req.query.year ?? ''), 10)
    if (!shipId || Number.isNaN(year)) {
      res.status(400).json({ error: 'shipId and year are required' })
      return
    }
    const snapshot = await getAdjustedComplianceBalance(repo, shipId, year)
    res.json(snapshot)
  } catch (err) {
    next(err)
  }
})


