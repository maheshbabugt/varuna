import type { Route, RouteComparison, VesselType, FuelType } from '../domain/routes'

export interface RoutesQuery {
  vesselType?: VesselType
  fuelType?: FuelType
  year?: number
}

export interface RoutesPort {
  listRoutes(filters?: RoutesQuery): Promise<Route[]>
  setBaseline(routeId: string): Promise<void>
  getComparisons(): Promise<RouteComparison[]>
}


