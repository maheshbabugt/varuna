import { Router } from 'express'
import { PgBankingRepository } from '../../outbound/postgres/PgBankingRepository'
import { PgComplianceRepository } from '../../outbound/postgres/PgComplianceRepository'
import { bankSurplus } from '../../../core/application/banking/bankSurplus'
import { applyBanked } from '../../../core/application/banking/applyBanked'

const bankingRepo = new PgBankingRepository()
const complianceRepo = new PgComplianceRepository()

export const bankingRouter = Router()

bankingRouter.get('/records', async (req, res, next) => {
  try {
    const shipId = String(req.query.shipId ?? '')
    const year = Number.parseInt(String(req.query.year ?? ''), 10)
    if (!shipId || Number.isNaN(year)) {
      res.status(400).json({ error: 'shipId and year are required' })
      return
    }
    const records = await complianceRepo.getBankEntries(shipId, year)
    res.json(records)
  } catch (err) {
    next(err)
  }
})

bankingRouter.post('/bank', async (req, res, next) => {
  try {
    const { shipId, year, amount } = req.body ?? {}
    if (!shipId || typeof year !== 'number' || typeof amount !== 'number') {
      res.status(400).json({ error: 'shipId, year, and amount are required' })
      return
    }
    const result = await bankSurplus(bankingRepo, shipId, year, amount)
    res.json(result)
  } catch (err) {
    next(err)
  }
})

bankingRouter.post('/apply', async (req, res, next) => {
  try {
    const { shipId, year, amount } = req.body ?? {}
    if (!shipId || typeof year !== 'number' || typeof amount !== 'number') {
      res.status(400).json({ error: 'shipId, year, and amount are required' })
      return
    }
    const result = await applyBanked(bankingRepo, shipId, year, amount)
    res.json(result)
  } catch (err) {
    next(err)
  }
})


