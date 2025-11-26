import { useEffect, useState } from 'react'
import type { RoutesPort } from '../../../core/ports/RoutesPort'
import type { RouteComparison } from '../../../core/domain/routes'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts'

interface CompareTabProps {
  routesPort: RoutesPort
}

const TARGET_INTENSITY = 89.3368

export function CompareTab({ routesPort }: CompareTabProps) {
  const [rows, setRows] = useState<RouteComparison[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    void loadData()
  }, [])

  async function loadData() {
    try {
      setLoading(true)
      setError(null)
      const data = await routesPort.getComparisons()
      setRows(data)
    } catch (e) {
      setError((e as Error).message ?? 'Failed to load comparison data')
    } finally {
      setLoading(false)
    }
  }

  const chartData = rows.map((r) => ({
    id: r.comparisonRouteId,
    baseline: r.baselineGhgIntensity,
    comparison: r.comparisonGhgIntensity,
    target: TARGET_INTENSITY
  }))

  return (
    <section aria-label="Compare">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-semibold text-slate-100">Route comparison</h2>
          <p className="text-xs text-slate-400">
            Target intensity {TARGET_INTENSITY.toFixed(4)} gCO₂e/MJ (2% below 91.16)
          </p>
        </div>
        <button
          type="button"
          onClick={loadData}
          className="rounded-md border border-slate-700 bg-slate-800 px-3 py-1 text-xs font-medium text-slate-100 hover:bg-slate-700"
        >
          Refresh
        </button>
      </div>

      {error && (
        <div className="mb-3 rounded-md border border-danger/60 bg-danger/10 px-3 py-2 text-xs text-danger">
          {error}
        </div>
      )}

      <div className="mb-4 overflow-x-auto rounded-lg border border-slate-800 bg-slate-900/60">
        <table className="min-w-full text-left text-xs">
          <thead className="bg-slate-900/80 text-slate-300">
            <tr>
              <th className="px-3 py-2 font-medium">Baseline route</th>
              <th className="px-3 py-2 font-medium">Comparison route</th>
              <th className="px-3 py-2 font-medium">Baseline (gCO₂e/MJ)</th>
              <th className="px-3 py-2 font-medium">Comparison (gCO₂e/MJ)</th>
              <th className="px-3 py-2 font-medium">% difference</th>
              <th className="px-3 py-2 font-medium">Compliant</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {loading && (
              <tr>
                <td colSpan={6} className="px-3 py-4 text-center text-slate-400">
                  Loading comparison…
                </td>
              </tr>
            )}
            {!loading && rows.length === 0 && (
              <tr>
                <td colSpan={6} className="px-3 py-4 text-center text-slate-500">
                  No comparison data available.
                </td>
              </tr>
            )}
            {!loading &&
              rows.map((r) => (
                <tr key={`${r.baselineRouteId}-${r.comparisonRouteId}`}>
                  <td className="px-3 py-2">{r.baselineRouteId}</td>
                  <td className="px-3 py-2">{r.comparisonRouteId}</td>
                  <td className="px-3 py-2">{r.baselineGhgIntensity.toFixed(3)}</td>
                  <td className="px-3 py-2">{r.comparisonGhgIntensity.toFixed(3)}</td>
                  <td className="px-3 py-2">
                    {r.percentDiff > 0 ? '+' : ''}
                    {r.percentDiff.toFixed(2)}%
                  </td>
                  <td className="px-3 py-2">
                    {r.isCompliant ? (
                      <span className="rounded-full bg-success/20 px-2 py-0.5 text-[10px] font-semibold text-success">
                        ✅ Compliant
                      </span>
                    ) : (
                      <span className="rounded-full bg-danger/20 px-2 py-0.5 text-[10px] font-semibold text-danger">
                        ❌ Non-compliant
                      </span>
                    )}
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      <div className="h-64 rounded-lg border border-slate-800 bg-slate-900/60 p-3">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis dataKey="id" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip
              contentStyle={{ backgroundColor: '#020617', borderColor: '#1e293b', fontSize: 12 }}
            />
            <Legend />
            <Bar dataKey="baseline" fill="#0ea5e9" name="Baseline" />
            <Bar dataKey="comparison" fill="#22c55e" name="Comparison" />
            <Bar dataKey="target" fill="#f97316" name="Target" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  )
}


