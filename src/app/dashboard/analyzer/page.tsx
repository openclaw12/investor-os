"use client"

import { useState, useMemo } from "react"
import { useSearchParams } from "next/navigation"
import { Search, Building2 } from "lucide-react"
import { Input } from "@/components/ui/input"
import { DashboardHeader } from "@/components/layout/dashboard-header"
import { DealAnalyzer } from "@/components/deal/deal-analyzer"
import { mockProperties } from "@/lib/mock-data"
import { formatCurrency } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { Suspense } from "react"

function AnalyzerContent() {
  const searchParams = useSearchParams()
  const propertyId = searchParams.get("id")
  const [search, setSearch] = useState("")

  const initialProperty = useMemo(() => {
    if (propertyId) return mockProperties.find((p) => p.id === propertyId) || null
    return null
  }, [propertyId])

  const [selected, setSelected] = useState(initialProperty)

  const searchResults = useMemo(() => {
    if (!search) return []
    const q = search.toLowerCase()
    return mockProperties
      .filter((p) => p.name.toLowerCase().includes(q) || p.city.toLowerCase().includes(q))
      .slice(0, 8)
  }, [search])

  if (!selected) {
    return (
      <div className="p-6">
        <DashboardHeader
          title="Deal Analyzer"
          description="Select a property to run full financial analysis"
        />
        <div className="max-w-2xl mx-auto mt-12">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-500" />
            <Input
              placeholder="Search for a property to analyze..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-12 h-14 text-lg bg-zinc-800/50"
            />
          </div>
          {searchResults.length > 0 && (
            <div className="mt-3 border border-zinc-800 rounded-xl overflow-hidden">
              {searchResults.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setSelected(p)}
                  className="w-full flex items-center gap-4 p-4 hover:bg-zinc-800/50 transition-colors border-b border-zinc-800 last:border-0 cursor-pointer"
                >
                  <img src={p.image} alt="" className="w-14 h-14 rounded-lg object-cover" />
                  <div className="flex-1 text-left">
                    <div className="text-sm font-medium text-white">{p.name}</div>
                    <div className="text-xs text-zinc-400">{p.city}, {p.state}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold text-emerald-400">{formatCurrency(p.price)}</div>
                    <Badge variant="secondary" className="text-[10px]">AI {p.aiScore}</Badge>
                  </div>
                </button>
              ))}
            </div>
          )}
          {!search && (
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-3">
              <p className="col-span-full text-sm text-zinc-500 mb-2">Top Rated Properties:</p>
              {mockProperties
                .sort((a, b) => b.aiScore - a.aiScore)
                .slice(0, 6)
                .map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setSelected(p)}
                    className="flex items-center gap-3 p-3 bg-zinc-800/30 border border-zinc-800 rounded-xl hover:border-zinc-700 transition-colors cursor-pointer"
                  >
                    <img src={p.image} alt="" className="w-12 h-12 rounded-lg object-cover" />
                    <div className="flex-1 text-left min-w-0">
                      <div className="text-sm font-medium text-white truncate">{p.name}</div>
                      <div className="text-xs text-zinc-400">{p.city}, {p.state}</div>
                    </div>
                    <Badge variant="default">AI {p.aiScore}</Badge>
                  </button>
                ))}
            </div>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="p-6">
      <DashboardHeader
        title={selected.name}
        description={`${selected.city}, ${selected.state} ${selected.zip} · ${formatCurrency(selected.price)}`}
        action={
          <button
            onClick={() => setSelected(null)}
            className="text-sm text-zinc-400 hover:text-white transition-colors cursor-pointer"
          >
            ← Back to search
          </button>
        }
      />
      <DealAnalyzer property={selected} />
    </div>
  )
}

export default function AnalyzerPage() {
  return (
    <Suspense fallback={<div className="p-6"><DashboardHeader title="Deal Analyzer" description="Loading..." /></div>}>
      <AnalyzerContent />
    </Suspense>
  )
}
