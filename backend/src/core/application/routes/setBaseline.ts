import type { RoutesRepository } from '../../ports/RoutesRepository'

export async function setBaseline(repo: RoutesRepository, id: number): Promise<void> {
  const route = await repo.findById(id)
  if (!route) {
    throw new Error('Route not found')
  }
  await repo.clearBaseline()
  await repo.setBaseline(id)
}


