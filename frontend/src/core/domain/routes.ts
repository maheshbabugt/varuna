export type VesselType = 'Container' | 'BulkCarrier' | 'Tanker' | 'RoRo'

export type FuelType = 'HFO' | 'LNG' | 'MGO'

export interface Route {
  id: string
  routeId: string
  vesselType: VesselType
  fuelType: FuelType
  year: number
  ghgIntensity: number // gCO₂e/MJ
  fuelConsumptionTonnes: number
  distanceKm: number
  totalEmissionsTonnes: number
  isBaseline: boolean
}

export interface RouteComparison {
  baselineRouteId: string
  comparisonRouteId: string
  baselineGhgIntensity: number
  comparisonGhgIntensity: number
  percentDiff: number
  isCompliant: boolean
}


