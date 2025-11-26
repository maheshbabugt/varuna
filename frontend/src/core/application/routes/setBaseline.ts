import type { RoutesPort } from '../../ports/RoutesPort'

export async function setBaselineUseCase(routesPort: RoutesPort, routeId: string): Promise<void> {
  await routesPort.setBaseline(routeId)
}


