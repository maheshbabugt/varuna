import type { RoutesRepository } from '../../ports/RoutesRepository'
import type { RouteComparison } from '../../domain/routes'

const TARGET_INTENSITY_2025 = 89.3368

export async function getRouteComparisons(repo: RoutesRepository): Promise<RouteComparison[]> {
  const routes = await repo.findAll()
  const baseline = routes.find((r) => r.isBaseline)
  if (!baseline) {
    return []
  }

  return routes
    .filter((r) => r.id !== baseline.id)
    .map((r) => {
      const baselineGhgIntensity = baseline.ghgIntensity
      const comparisonGhgIntensity = r.ghgIntensity
      const percentDiff = ((comparisonGhgIntensity / baselineGhgIntensity) - 1) * 100
      const isCompliant = comparisonGhgIntensity <= TARGET_INTENSITY_2025

      return {
        baselineRouteId: baseline.routeId,
        comparisonRouteId: r.routeId,
        baselineGhgIntensity,
        comparisonGhgIntensity,
        percentDiff,
        isCompliant
      }
    })
}


