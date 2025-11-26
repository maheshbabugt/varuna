import { Router } from 'express'
import { PgPoolsRepository } from '../../outbound/postgres/PgPoolsRepository'
import { createPool } from '../../../core/application/pooling/createPool'

const poolsRepo = new PgPoolsRepository()

export const poolsRouter = Router()

poolsRouter.post('/', async (req, res, next) => {
  try {
    const { year, members } = req.body ?? {}
    if (typeof year !== 'number' || !Array.isArray(members)) {
      res.status(400).json({ error: 'year (number) and members (array) are required' })
      return
    }

    const inputMembers = members.map((m: any) => ({
      shipId: String(m.shipId),
      cbBefore: Number(m.cbBefore)
    }))

    const pool = await createPool(poolsRepo, year, inputMembers)
    res.json(pool)
  } catch (err) {
    next(err)
  }
})


