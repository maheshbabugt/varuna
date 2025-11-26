import { useEffect, useState } from 'react'
import type { CompliancePort } from '../../../core/ports/CompliancePort'
import type { BankingPort } from '../../../core/ports/BankingPort'
import type { BankRecord, BankingOperationResult } from '../../../core/domain/banking'

interface BankingTabProps {
  compliancePort: CompliancePort
  bankingPort: BankingPort
}

export function BankingTab({ compliancePort, bankingPort }: BankingTabProps) {
  const [shipId, setShipId] = useState('SHIP-001')
  const [year, setYear] = useState(2024)
  const [cb, setCb] = useState<number | null>(null)
  const [bankRecords, setBankRecords] = useState<BankRecord[]>([])
  const [amount, setAmount] = useState<number | ''>('')
  const [kpi, setKpi] = useState<BankingOperationResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    void refreshAll()
  }, [])

  async function refreshAll() {
    try {
      setLoading(true)
      setError(null)
      const [cbSnapshot, records] = await Promise.all([
        compliancePort.getComplianceBalance(shipId, year),
        bankingPort.getBankRecords(shipId, year)
      ])
      setCb(cbSnapshot.cbAfter)
      setBankRecords(records)
      setKpi(null)
    } catch (e) {
      setError((e as Error).message ?? 'Failed to load banking data')
    } finally {
      setLoading(false)
    }
  }

  const totalBanked = bankRecords.reduce((sum, r) => sum + r.amount, 0)

  const disableActions = !cb || cb <= 0

  async function handleBank() {
    if (!amount || amount <= 0 || cb === null) return
    if (amount > cb) {
      setError('Cannot bank more than current compliance balance.')
      return
    }
    try {
      setLoading(true)
      setError(null)
      const result = await bankingPort.bankSurplus(shipId, year, amount)
      setKpi(result)
      await refreshAll()
    } catch (e) {
      setError((e as Error).message ?? 'Banking failed')
    } finally {
      setLoading(false)
    }
  }

  async function handleApply() {
    if (!amount || amount <= 0) return
    if (amount > totalBanked) {
      setError('Cannot apply more than available banked surplus.')
      return
    }
    try {
      setLoading(true)
      setError(null)
      const result = await bankingPort.applyBanked(shipId, year, amount)
      setKpi(result)
      await refreshAll()
    } catch (e) {
      setError((e as Error).message ?? 'Apply failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section aria-label="Banking">
      <div className="mb-4 flex flex-wrap items-end gap-3">
        <div>
          <label className="block text-xs font-medium text-slate-400">Ship ID</label>
          <input
            className="mt-1 rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-sm"
            value={shipId}
            onChange={(e) => setShipId(e.target.value)}
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-400">Year</label>
          <input
            type="number"
            className="mt-1 w-24 rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-sm"
            value={year}
            onChange={(e) => setYear(Number.parseInt(e.target.value, 10))}
          />
        </div>
        <button
          type="button"
          onClick={refreshAll}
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

      <div className="mb-4 grid gap-3 md:grid-cols-3">
        <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-3">
          <div className="text-xs text-slate-400">Current CB (gCO₂e)</div>
          <div className="mt-1 text-lg font-semibold">
            {cb === null ? '—' : cb.toLocaleString(undefined, { maximumFractionDigits: 0 })}
          </div>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-3">
          <div className="text-xs text-slate-400">Total banked</div>
          <div className="mt-1 text-lg font-semibold">
            {totalBanked.toLocaleString(undefined, { maximumFractionDigits: 0 })}
          </div>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-3">
          <div className="text-xs text-slate-400">Last operation</div>
          {kpi ? (
            <div className="mt-1 text-xs">
              <div>CB before: {kpi.cbBefore.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
              <div>Applied: {kpi.applied.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
              <div>CB after: {kpi.cbAfter.toLocaleString(undefined, { maximumFractionDigits: 0 })}</div>
            </div>
          ) : (
            <div className="mt-1 text-xs text-slate-500">No operation yet.</div>
          )}
        </div>
      </div>

      <div className="mb-3 flex flex-wrap items-end gap-3">
        <div>
          <label className="block text-xs font-medium text-slate-400">
            Amount to bank/apply (gCO₂e)
          </label>
          <input
            type="number"
            className="mt-1 w-40 rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-sm"
            value={amount}
            onChange={(e) =>
              setAmount(e.target.value ? Number.parseFloat(e.target.value) : ('' as ''))
            }
          />
        </div>
        <button
          type="button"
          disabled={disableActions || loading}
          onClick={handleBank}
          className="rounded-md border border-primary-600 bg-primary-600 px-3 py-1 text-xs font-medium text-white hover:bg-primary-700 disabled:cursor-not-allowed disabled:border-slate-700 disabled:bg-slate-800 disabled:text-slate-500"
        >
          Bank surplus
        </button>
        <button
          type="button"
          disabled={loading || totalBanked <= 0}
          onClick={handleApply}
          className="rounded-md border border-slate-600 bg-slate-700 px-3 py-1 text-xs font-medium text-white hover:bg-slate-600 disabled:cursor-not-allowed disabled:border-slate-700 disabled:bg-slate-800 disabled:text-slate-500"
        >
          Apply banked
        </button>
      </div>

      <div className="overflow-x-auto rounded-lg border border-slate-800 bg-slate-900/60">
        <table className="min-w-full text-left text-xs">
          <thead className="bg-slate-900/80 text-slate-300">
            <tr>
              <th className="px-3 py-2 font-medium">ID</th>
              <th className="px-3 py-2 font-medium">Amount</th>
              <th className="px-3 py-2 font-medium">Created at</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {loading && (
              <tr>
                <td colSpan={3} className="px-3 py-4 text-center text-slate-400">
                  Loading bank records…
                </td>
              </tr>
            )}
            {!loading && bankRecords.length === 0 && (
              <tr>
                <td colSpan={3} className="px-3 py-4 text-center text-slate-500">
                  No bank records for this ship/year.
                </td>
              </tr>
            )}
            {!loading &&
              bankRecords.map((r) => (
                <tr key={r.id}>
                  <td className="px-3 py-2">{r.id}</td>
                  <td className="px-3 py-2">
                    {r.amount.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                  </td>
                  <td className="px-3 py-2">
                    {new Date(r.createdAt).toLocaleString(undefined, {
                      dateStyle: 'short',
                      timeStyle: 'short'
                    })}
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}


