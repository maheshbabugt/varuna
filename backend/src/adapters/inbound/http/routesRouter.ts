import { Router } from 'express'
import { PgRoutesRepository } from '../../outbound/postgres/PgRoutesRepository'
import { getAllRoutes } from '../../../core/application/routes/getRoutes'
import { setBaseline } from '../../../core/application/routes/setBaseline'
import { getRouteComparisons } from '../../../core/application/routes/getComparisons'

const repo = new PgRoutesRepository()

export const routesRouter = Router()

routesRouter.get('/', async (_req, res, next) => {
  try {
    const routes = await getAllRoutes(repo)
    res.json(routes)
  } catch (err) {
    next(err)
  }
})

routesRouter.post('/:id/baseline', async (req, res, next) => {
  try {
    const id = Number.parseInt(req.params.id, 10)
    await setBaseline(repo, id)
    res.status(204).send()
  } catch (err) {
    next(err)
  }
})

routesRouter.get('/comparison', async (_req, res, next) => {
  try {
    const comparison = await getRouteComparisons(repo)
    res.json(comparison)
  } catch (err) {
    next(err)
  }
})


