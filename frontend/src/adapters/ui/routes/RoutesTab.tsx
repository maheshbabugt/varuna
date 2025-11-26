"use client"

import { useEffect, useMemo, useState } from "react"
import type { RoutesPort } from "../../../core/ports/RoutesPort"
import type { FuelType, Route, VesselType } from "../../../core/domain/routes"
import { listRoutesUseCase } from "../../../core/application/routes/listRoutes"
import { setBaselineUseCase } from "../../../core/application/routes/setBaseline"

interface RoutesTabProps {
  routesPort: RoutesPort
}

export function RoutesTab({ routesPort }: RoutesTabProps) {
  const [routes, setRoutes] = useState<Route[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [vesselType, setVesselType] = useState<VesselType | "">("")
  const [fuelType, setFuelType] = useState<FuelType | "">("")
  const [year, setYear] = useState<number | "">("")
  const [baselineBusyId, setBaselineBusyId] = useState<string | null>(null)

  useEffect(() => {
    void loadRoutes()
  }, [])

  async function loadRoutes() {
    try {
      setLoading(true)
      setError(null)
      const data = await listRoutesUseCase(routesPort)
      setRoutes(data)
    } catch (e) {
      const errorMessage = (e as Error).message ?? "Failed to load routes"
      if (errorMessage.includes("ERR_CONNECTION_REFUSED")) {
        setError("Cannot connect to backend server. Make sure the backend is running on http://localhost:4000")
      } else {
        setError(errorMessage)
      }
    } finally {
      setLoading(false)
    }
  }

  const filteredRoutes = useMemo(() => {
    return routes.filter((r) => {
      if (vesselType && r.vesselType !== vesselType) return false
      if (fuelType && r.fuelType !== fuelType) return false
      if (year && r.year !== year) return false
      return true
    })
  }, [routes, vesselType, fuelType, year])

  async function handleSetBaseline(id: string) {
    try {
      setBaselineBusyId(id)
      setError(null)
      await setBaselineUseCase(routesPort, id)
      await loadRoutes()
    } catch (e) {
      setError((e as Error).message ?? "Failed to set baseline")
    } finally {
      setBaselineBusyId(null)
    }
  }

  const vesselTypes = Array.from(new Set(routes.map((r) => r.vesselType)))
  const fuelTypes = Array.from(new Set(routes.map((r) => r.fuelType)))
  const years = Array.from(new Set(routes.map((r) => r.year))).sort()

  return (
    <section aria-label="Routes">
      <div className="mb-4 flex flex-wrap items-end gap-3">
        <div>
          <label className="block text-xs font-medium text-slate-400">Vessel type</label>
          <select
            className="mt-1 rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-sm"
            value={vesselType}
            onChange={(e) => setVesselType((e.target.value || "") as VesselType | "")}
          >
            <option value="">All</option>
            {vesselTypes.map((v) => (
              <option key={v} value={v}>
                {v}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-400">Fuel type</label>
          <select
            className="mt-1 rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-sm"
            value={fuelType}
            onChange={(e) => setFuelType((e.target.value || "") as FuelType | "")}
          >
            <option value="">All</option>
            {fuelTypes.map((f) => (
              <option key={f} value={f}>
                {f}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-400">Year</label>
          <select
            className="mt-1 rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-sm"
            value={year}
            onChange={(e) => setYear(e.target.value ? Number.parseInt(e.target.value, 10) : ("" as const))}
          >
            <option value="">All</option>
            {years.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </div>
        <button
          type="button"
          onClick={loadRoutes}
          className="ml-auto rounded-md border border-slate-700 bg-slate-800 px-3 py-1 text-xs font-medium text-slate-100 hover:bg-slate-700"
        >
          Refresh
        </button>
      </div>

      {error && (
        <div className="mb-3 rounded-md border border-danger/60 bg-danger/10 px-3 py-2 text-xs text-danger">
          {error}
        </div>
      )}

      <div className="overflow-x-auto rounded-lg border border-slate-800 bg-slate-900/60">
        <table className="min-w-full text-left text-xs">
          <thead className="bg-slate-900/80 text-slate-300">
            <tr>
              <th className="px-3 py-2 font-medium">Route ID</th>
              <th className="px-3 py-2 font-medium">Vessel</th>
              <th className="px-3 py-2 font-medium">Fuel</th>
              <th className="px-3 py-2 font-medium">Year</th>
              <th className="px-3 py-2 font-medium">GHG Intensity (gCO₂e/MJ)</th>
              <th className="px-3 py-2 font-medium">Fuel (t)</th>
              <th className="px-3 py-2 font-medium">Distance (km)</th>
              <th className="px-3 py-2 font-medium">Emissions (t)</th>
              <th className="px-3 py-2 font-medium">Baseline</th>
              <th className="px-3 py-2 font-medium" />
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {loading && (
              <tr>
                <td colSpan={10} className="px-3 py-4 text-center text-slate-400">
                  Loading routes…
                </td>
              </tr>
            )}
            {!loading && filteredRoutes.length === 0 && (
              <tr>
                <td colSpan={10} className="px-3 py-4 text-center text-slate-500">
                  No routes found.
                </td>
              </tr>
            )}
            {!loading &&
              filteredRoutes.map((r) => (
                <tr key={r.id} className="hover:bg-slate-800/60">
                  <td className="px-3 py-2">{r.routeId}</td>
                  <td className="px-3 py-2">{r.vesselType}</td>
                  <td className="px-3 py-2">{r.fuelType}</td>
                  <td className="px-3 py-2">{r.year}</td>
                  <td className="px-3 py-2">{r.ghgIntensity.toFixed(3)}</td>
                  <td className="px-3 py-2">{r.fuelConsumptionTonnes.toLocaleString()}</td>
                  <td className="px-3 py-2">{r.distanceKm.toLocaleString()}</td>
                  <td className="px-3 py-2">{r.totalEmissionsTonnes.toLocaleString()}</td>
                  <td className="px-3 py-2">
                    {r.isBaseline ? (
                      <span className="rounded-full bg-success/20 px-2 py-0.5 text-[10px] font-semibold text-success">
                        BASELINE
                      </span>
                    ) : (
                      <span className="text-[10px] text-slate-500">—</span>
                    )}
                  </td>
                  <td className="px-3 py-2 text-right">
                    <button
                      type="button"
                      disabled={r.isBaseline || !!baselineBusyId}
                      onClick={() => handleSetBaseline(r.id)}
                      className="rounded-md border border-primary-600 bg-primary-600 px-2 py-1 text-[11px] font-medium text-white hover:bg-primary-700 disabled:cursor-not-allowed disabled:border-slate-700 disabled:bg-slate-800 disabled:text-slate-500"
                    >
                      {baselineBusyId === r.id ? "Saving…" : "Set Baseline"}
                    </button>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
