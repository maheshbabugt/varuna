import type { RoutesRepository } from '../../ports/RoutesRepository'
import type { Route } from '../../domain/routes'

export async function getAllRoutes(repo: RoutesRepository): Promise<Route[]> {
  return repo.findAll()
}


