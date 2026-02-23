"use client"

import { useState, useMemo } from "react"
import { MapView } from "@/components/map/map-view"
import { FilterPanel, defaultFilters } from "@/components/filters/filter-panel"
import { PropertyCard } from "@/components/deal/property-card"
import { mockProperties } from "@/lib/mock-data"
import { List, Map as MapIcon, Grid3X3 } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { FilterState, Property } from "@/types"

function applyFilters(properties: Property[], filters: FilterState): Property[] {
  return properties.filter((p) => {
    if (p.price < filters.priceMin || p.price > filters.priceMax) return false
    if (p.capRate < filters.capRateMin) return false
    if (p.cashOnCash < filters.cashOnCashMin) return false
    if (filters.categories.length > 0 && !filters.categories.includes(p.category)) return false
    if (filters.strategies.length > 0 && !filters.strategies.some((s) => p.strategy.includes(s))) return false
    if (filters.states.length > 0 && !filters.states.includes(p.state)) return false
    if (p.aiScore < filters.aiScoreMin) return false
    if (p.riskScore > filters.riskScoreMax) return false
    if (filters.opportunityZone === true && !p.opportunityZone) return false
    if (filters.offMarket === true && !p.offMarket) return false
    return true
  })
}

export default function DashboardMapPage() {
  const [filters, setFilters] = useState<FilterState>(defaultFilters)
  const [view, setView] = useState<"map" | "split" | "list">("split")
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null)

  const filteredProperties = useMemo(() => applyFilters(mockProperties, filters), [filters])

  return (
    <div className="h-[calc(100vh-4rem)] flex flex-col">
      {/* View toggle bar */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-zinc-800 bg-zinc-900/50 shrink-0">
        <div className="flex items-center gap-2">
          <div className="flex bg-zinc-800 rounded-lg p-0.5">
            <Button
              variant={view === "map" ? "default" : "ghost"}
              size="sm"
              className="h-7 text-xs"
              onClick={() => setView("map")}
            >
              <MapIcon className="w-3.5 h-3.5 mr-1" />
              Map
            </Button>
            <Button
              variant={view === "split" ? "default" : "ghost"}
              size="sm"
              className="h-7 text-xs"
              onClick={() => setView("split")}
            >
              <Grid3X3 className="w-3.5 h-3.5 mr-1" />
              Split
            </Button>
            <Button
              variant={view === "list" ? "default" : "ghost"}
              size="sm"
              className="h-7 text-xs"
              onClick={() => setView("list")}
            >
              <List className="w-3.5 h-3.5 mr-1" />
              List
            </Button>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Filters */}
        <div className="shrink-0 p-3 overflow-y-auto">
          <FilterPanel filters={filters} onChange={setFilters} resultCount={filteredProperties.length} />
        </div>

        {/* Map + Listings */}
        <div className="flex-1 flex overflow-hidden">
          {(view === "map" || view === "split") && (
            <div className={`${view === "split" ? "w-1/2" : "flex-1"} p-3`}>
              <MapView
                properties={filteredProperties}
                selectedProperty={selectedProperty}
                onSelectProperty={setSelectedProperty}
              />
            </div>
          )}

          {(view === "list" || view === "split") && (
            <div className={`${view === "split" ? "w-1/2" : "flex-1"} p-3 overflow-y-auto`}>
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-3">
                {filteredProperties.slice(0, 20).map((property) => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </div>
              {filteredProperties.length > 20 && (
                <div className="text-center py-4 text-sm text-zinc-500">
                  Showing 20 of {filteredProperties.length} results
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
