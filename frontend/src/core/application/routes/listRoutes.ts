import type { RoutesPort, RoutesQuery } from '../../ports/RoutesPort'
import type { Route } from '../../domain/routes'

export async function listRoutesUseCase(
  routesPort: RoutesPort,
  filters?: RoutesQuery
): Promise<Route[]> {
  return routesPort.listRoutes(filters)
}


