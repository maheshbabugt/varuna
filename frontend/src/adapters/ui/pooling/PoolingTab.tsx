import { useState } from 'react'
import type { PoolingPort } from '../../../core/ports/PoolingPort'
import type { PoolMember } from '../../../core/domain/pooling'

interface PoolingTabProps {
  poolingPort: PoolingPort
}

interface EditableMember extends PoolMember {
  isDeficit: boolean
}

export function PoolingTab({ poolingPort }: PoolingTabProps) {
  const [year, setYear] = useState(2024)
  const [members, setMembers] = useState<EditableMember[]>([
    { shipId: 'SHIP-A', cbBefore: 1_000_000, cbAfter: 0, isDeficit: false },
    { shipId: 'SHIP-B', cbBefore: -600_000, cbAfter: 0, isDeficit: true }
  ])
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [creating, setCreating] = useState(false)

  const poolSum = members.reduce((sum, m) => sum + m.cbBefore, 0)
  const isValid = poolSum >= 0

  function updateMember(index: number, changes: Partial<EditableMember>) {
    setMembers((prev) => prev.map((m, i) => (i === index ? { ...m, ...changes } : m)))
  }

  function addMember() {
    setMembers((prev) => [
      ...prev,
      { shipId: `SHIP-${prev.length + 1}`, cbBefore: 0, cbAfter: 0, isDeficit: false }
    ])
  }

  function removeMember(index: number) {
    setMembers((prev) => prev.filter((_, i) => i !== index))
  }

  async function handleCreatePool() {
    if (!isValid) {
      setError('Pool sum must be ≥ 0.')
      return
    }
    try {
      setCreating(true)
      setError(null)
      setSuccess(null)
      const payload = {
        year,
        members: members.map((m) => ({ shipId: m.shipId, cbBefore: m.cbBefore }))
      }
      const pool = await poolingPort.createPool(payload)
      setSuccess(
        `Pool ${pool.id} created. Sum after pooling: ${pool.members
          .reduce((sum, m) => sum + m.cbAfter, 0)
          .toLocaleString(undefined, { maximumFractionDigits: 0 })} gCO₂e.`
      )
    } catch (e) {
      setError((e as Error).message ?? 'Failed to create pool')
    } finally {
      setCreating(false)
    }
  }

  return (
    <section aria-label="Pooling">
      <div className="mb-4 flex flex-wrap items-end gap-3">
        <div>
          <label className="block text-xs font-medium text-slate-400">Year</label>
          <input
            type="number"
            className="mt-1 w-24 rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-sm"
            value={year}
            onChange={(e) => setYear(Number.parseInt(e.target.value, 10))}
          />
        </div>
        <div className="ml-auto flex items-center gap-2">
          <span className="text-xs text-slate-400">Pool sum</span>
          <span
            className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
              poolSum >= 0 ? 'bg-success/20 text-success' : 'bg-danger/20 text-danger'
            }`}
          >
            {poolSum.toLocaleString(undefined, { maximumFractionDigits: 0 })} gCO₂e
          </span>
        </div>
      </div>

      {error && (
        <div className="mb-3 rounded-md border border-danger/60 bg-danger/10 px-3 py-2 text-xs text-danger">
          {error}
        </div>
      )}
      {success && (
        <div className="mb-3 rounded-md border border-success/60 bg-success/10 px-3 py-2 text-xs text-success">
          {success}
        </div>
      )}

      <div className="mb-3 overflow-x-auto rounded-lg border border-slate-800 bg-slate-900/60">
        <table className="min-w-full text-left text-xs">
          <thead className="bg-slate-900/80 text-slate-300">
            <tr>
              <th className="px-3 py-2 font-medium">Ship ID</th>
              <th className="px-3 py-2 font-medium">CB before</th>
              <th className="px-3 py-2 font-medium">Deficit?</th>
              <th className="px-3 py-2 font-medium" />
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {members.map((m, index) => (
              <tr key={m.shipId}>
                <td className="px-3 py-2">
                  <input
                    className="w-28 rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-xs"
                    value={m.shipId}
                    onChange={(e) => updateMember(index, { shipId: e.target.value })}
                  />
                </td>
                <td className="px-3 py-2">
                  <input
                    type="number"
                    className="w-32 rounded-md border border-slate-700 bg-slate-900 px-2 py-1 text-xs"
                    value={m.cbBefore}
                    onChange={(e) =>
                      updateMember(index, { cbBefore: Number.parseFloat(e.target.value) || 0 })
                    }
                  />
                </td>
                <td className="px-3 py-2">
                  <input
                    type="checkbox"
                    checked={m.isDeficit}
                    onChange={(e) => updateMember(index, { isDeficit: e.target.checked })}
                  />{' '}
                  <span className="text-[11px] text-slate-400">
                    {m.isDeficit ? 'Deficit ship' : 'Surplus ship'}
                  </span>
                </td>
                <td className="px-3 py-2 text-right">
                  <button
                    type="button"
                    onClick={() => removeMember(index)}
                    className="rounded-md border border-slate-700 bg-slate-800 px-2 py-1 text-[11px] text-slate-300 hover:bg-slate-700"
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={addMember}
          className="rounded-md border border-slate-700 bg-slate-800 px-3 py-1 text-xs font-medium text-slate-100 hover:bg-slate-700"
        >
          Add member
        </button>
        <button
          type="button"
          onClick={handleCreatePool}
          disabled={!isValid || creating}
          className="rounded-md border border-primary-600 bg-primary-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-primary-700 disabled:cursor-not-allowed disabled:border-slate-700 disabled:bg-slate-800 disabled:text-slate-500"
        >
          Create pool
        </button>
      </div>
    </section>
  )
}


