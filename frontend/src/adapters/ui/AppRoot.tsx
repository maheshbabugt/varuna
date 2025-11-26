"use client"

import { useState } from "react"
import { Layout } from "./components/Layout"
import { RoutesApiAdapter } from "../infrastructure/api/RoutesApiAdapter"
import { ComplianceApiAdapter } from "../infrastructure/api/ComplianceApiAdapter"
import { BankingApiAdapter } from "../infrastructure/api/BankingApiAdapter"
import { PoolingApiAdapter } from "../infrastructure/api/PoolingApiAdapter"
import { RoutesTab } from "./routes/RoutesTab"
import { CompareTab } from "./compare/CompareTab"
import { BankingTab } from "./banking/BankingTab"
import { PoolingTab } from "./pooling/PoolingTab"

type TabKey = "routes" | "compare" | "banking" | "pooling"

const routesPort = new RoutesApiAdapter()
const compliancePort = new ComplianceApiAdapter()
const bankingPort = new BankingApiAdapter()
const poolingPort = new PoolingApiAdapter()

export function AppRoot() {
  const [activeTab, setActiveTab] = useState<TabKey>("routes")
  const [connectionError, setConnectionError] = useState<string | null>(null)

  const handleTabChange = (tab: TabKey) => {
    setActiveTab(tab)
    setConnectionError(null)
  }

  return (
    <Layout>
      <div className="mb-4">
        {connectionError && (
          <div className="mb-4 rounded-md bg-red-900/20 p-3 text-sm text-red-200 border border-red-700">
            {connectionError}
          </div>
        )}
      </div>

      <div className="mb-4 flex gap-2 border-b border-slate-800">
        {(
          [
            ["routes", "Routes"],
            ["compare", "Compare"],
            ["banking", "Banking"],
            ["pooling", "Pooling"],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => handleTabChange(key)}
            className={`border-b-2 px-3 py-2 text-sm font-medium transition ${
              activeTab === key
                ? "border-primary-500 text-primary-100"
                : "border-transparent text-slate-400 hover:text-slate-200"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {activeTab === "routes" && <RoutesTab routesPort={routesPort} />}
      {activeTab === "compare" && <CompareTab routesPort={routesPort} />}
      {activeTab === "banking" && <BankingTab compliancePort={compliancePort} bankingPort={bankingPort} />}
      {activeTab === "pooling" && <PoolingTab poolingPort={poolingPort} />}
    </Layout>
  )
}
