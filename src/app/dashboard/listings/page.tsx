"use client"

import { useState, useMemo } from "react"
import { Search, SlidersHorizontal, ArrowUpDown, Grid3X3, List } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { PropertyCard } from "@/components/deal/property-card"
import { DashboardHeader } from "@/components/layout/dashboard-header"
import { mockProperties } from "@/lib/mock-data"
import { formatCurrency, formatPercent } from "@/lib/utils"
import type { Property } from "@/types"

type SortKey = "price" | "capRate" | "aiScore" | "cashOnCash" | "noi"

export default function ListingsPage() {
  const [search, setSearch] = useState("")
  const [sortBy, setSortBy] = useState<SortKey>("aiScore")
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc")
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid")

  const filtered = useMemo(() => {
    let results = [...mockProperties]
    if (search) {
      const q = search.toLowerCase()
      results = results.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.city.toLowerCase().includes(q) ||
          p.state.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      )
    }
    results.sort((a, b) => {
      const mult = sortDir === "desc" ? -1 : 1
      return (a[sortBy] - b[sortBy]) * mult
    })
    return results
  }, [search, sortBy, sortDir])

  const toggleSort = (key: SortKey) => {
    if (sortBy === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"))
    } else {
      setSortBy(key)
      setSortDir("desc")
    }
  }

  return (
    <div className="p-6">
      <DashboardHeader
        title="Property Listings"
        description={`${filtered.length} properties across all markets`}
      />

      {/* Search and controls */}
      <div className="flex items-center gap-3 mb-6">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <Input
            placeholder="Search by name, city, state..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        <div className="flex items-center gap-2">
          {(["aiScore", "capRate", "price", "cashOnCash", "noi"] as SortKey[]).map((key) => (
            <Button
              key={key}
              variant={sortBy === key ? "default" : "outline"}
              size="sm"
              onClick={() => toggleSort(key)}
              className="text-xs"
            >
              {key === "aiScore" ? "AI Score" : key === "capRate" ? "Cap Rate" : key === "cashOnCash" ? "CoC" : key === "noi" ? "NOI" : "Price"}
              {sortBy === key && (
                <ArrowUpDown className="w-3 h-3 ml-1" />
              )}
            </Button>
          ))}
        </div>
        <div className="flex bg-zinc-800 rounded-lg p-0.5">
          <Button variant={viewMode === "grid" ? "default" : "ghost"} size="icon" className="h-8 w-8" onClick={() => setViewMode("grid")}>
            <Grid3X3 className="w-4 h-4" />
          </Button>
          <Button variant={viewMode === "table" ? "default" : "ghost"} size="icon" className="h-8 w-8" onClick={() => setViewMode("table")}>
            <List className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Results */}
      {viewMode === "grid" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.slice(0, 40).map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      ) : (
        <div className="border border-zinc-800 rounded-xl overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="bg-zinc-800/50 text-xs text-zinc-400 uppercase tracking-wider">
                <th className="text-left p-3">Property</th>
                <th className="text-left p-3">Location</th>
                <th className="text-right p-3">Price</th>
                <th className="text-right p-3">Cap Rate</th>
                <th className="text-right p-3">CoC</th>
                <th className="text-right p-3">NOI</th>
                <th className="text-right p-3">AI Score</th>
                <th className="text-right p-3">Risk</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {filtered.slice(0, 50).map((p) => (
                <tr key={p.id} className="hover:bg-zinc-800/30 transition-colors">
                  <td className="p-3">
                    <div className="flex items-center gap-3">
                      <img src={p.image} alt="" className="w-10 h-10 rounded-lg object-cover" />
                      <div>
                        <div className="text-sm font-medium text-white truncate max-w-[200px]">{p.name}</div>
                        <Badge variant="secondary" className="text-[10px] mt-0.5">{p.category}</Badge>
                      </div>
                    </div>
                  </td>
                  <td className="p-3 text-sm text-zinc-400">{p.city}, {p.state}</td>
                  <td className="p-3 text-sm text-white text-right font-medium">{formatCurrency(p.price)}</td>
                  <td className="p-3 text-sm text-emerald-400 text-right font-medium">{formatPercent(p.capRate)}</td>
                  <td className="p-3 text-sm text-cyan-400 text-right font-medium">{formatPercent(p.cashOnCash)}</td>
                  <td className="p-3 text-sm text-white text-right">{formatCurrency(p.noi)}</td>
                  <td className="p-3 text-right">
                    <Badge variant={p.aiScore >= 70 ? "default" : p.aiScore >= 50 ? "warning" : "destructive"}>
                      {p.aiScore}
                    </Badge>
                  </td>
                  <td className="p-3 text-right">
                    <Badge variant={p.riskScore <= 30 ? "default" : p.riskScore <= 60 ? "warning" : "destructive"}>
                      {p.riskScore}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
