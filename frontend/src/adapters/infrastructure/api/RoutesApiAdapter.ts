import type { RoutesPort, RoutesQuery } from '../../../core/ports/RoutesPort'
import type { Route, RouteComparison } from '../../../core/domain/routes'
import { apiClient } from './client'

export class RoutesApiAdapter implements RoutesPort {
  async listRoutes(filters?: RoutesQuery): Promise<Route[]> {
    return apiClient.get<Route[]>('/routes', {
      vesselType: filters?.vesselType,
      fuelType: filters?.fuelType,
      year: filters?.year
    })
  }

  async setBaseline(routeId: string): Promise<void> {
    await apiClient.post<void>(`/routes/${encodeURIComponent(routeId)}/baseline`)
  }

  async getComparisons(): Promise<RouteComparison[]> {
    return apiClient.get<RouteComparison[]>('/routes/comparison')
  }
}


