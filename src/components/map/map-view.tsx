"use client"

import { useState, useMemo } from "react"
import { MapPin, Layers, Maximize2, ZoomIn, ZoomOut, Navigation } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { formatCurrency } from "@/lib/utils"
import type { Property } from "@/types"

interface MapViewProps {
  properties: Property[]
  onSelectProperty?: (property: Property) => void
  selectedProperty?: Property | null
}

function PropertyPin({
  property,
  isSelected,
  onClick,
  style,
}: {
  property: Property
  isSelected: boolean
  onClick: () => void
  style: React.CSSProperties
}) {
  return (
    <button
      onClick={onClick}
      className="absolute group cursor-pointer z-10 hover:z-20"
      style={style}
    >
      <div
        className={`relative flex items-center gap-1 px-2 py-1 rounded-full text-[11px] font-bold shadow-lg transition-all duration-200 ${
          isSelected
            ? "bg-emerald-500 text-white scale-110 shadow-emerald-500/30"
            : property.aiScore >= 80
            ? "bg-emerald-600/90 text-white hover:bg-emerald-500"
            : property.aiScore >= 60
            ? "bg-cyan-600/90 text-white hover:bg-cyan-500"
            : property.aiScore >= 40
            ? "bg-amber-600/90 text-white hover:bg-amber-500"
            : "bg-zinc-700/90 text-zinc-200 hover:bg-zinc-600"
        }`}
      >
        {formatCurrency(property.price)}
      </div>
      <div
        className={`absolute left-1/2 -translate-x-1/2 top-full w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent ${
          isSelected ? "border-t-emerald-500" : "border-t-zinc-700"
        }`}
      />

      {/* Hover tooltip */}
      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-56 p-3 bg-zinc-900 border border-zinc-700 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        <div className="text-xs font-semibold text-white truncate">{property.name}</div>
        <div className="text-[10px] text-zinc-400 mt-1">{property.city}, {property.state}</div>
        <div className="flex items-center gap-2 mt-2">
          <span className="text-[10px] text-emerald-400">Cap {property.capRate}%</span>
          <span className="text-[10px] text-cyan-400">CoC {property.cashOnCash}%</span>
          <span className="text-[10px] text-amber-400">AI {property.aiScore}</span>
        </div>
      </div>
    </button>
  )
}

export function MapView({ properties, onSelectProperty, selectedProperty }: MapViewProps) {
  const [zoom, setZoom] = useState(1)
  const [heatMap, setHeatMap] = useState<string | null>(null)
  const [pan, setPan] = useState({ x: 0, y: 0 })

  // Convert lat/lng to rough pixel positions within the map area
  const pinPositions = useMemo(() => {
    if (properties.length === 0) return []

    const minLat = 24
    const maxLat = 50
    const minLng = -125
    const maxLng = -66

    return properties.slice(0, 80).map((p) => {
      const x = ((p.lng - minLng) / (maxLng - minLng)) * 100
      const y = ((maxLat - p.lat) / (maxLat - minLat)) * 100
      return { property: p, x: Math.max(5, Math.min(95, x)), y: Math.max(5, Math.min(95, y)) }
    })
  }, [properties])

  const heatMaps = [
    { id: "cap_rate", label: "Cap Rate" },
    { id: "rent_growth", label: "Rent Growth" },
    { id: "crime", label: "Crime Index" },
    { id: "ai_score", label: "AI Score" },
  ]

  return (
    <div className="relative w-full h-full rounded-xl overflow-hidden border border-zinc-800 bg-[#0a1628]">
      {/* Map background with US shape suggestion */}
      <div className="absolute inset-0 map-gradient">
        {/* Grid lines */}
        <svg className="absolute inset-0 w-full h-full opacity-10" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#1e3a5f" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>

        {/* Heat map overlay */}
        {heatMap && (
          <div className="absolute inset-0 opacity-20">
            {pinPositions.map((pin, i) => {
              const value =
                heatMap === "cap_rate" ? pin.property.capRate / 15 :
                heatMap === "rent_growth" ? pin.property.rentGrowth / 12 :
                heatMap === "crime" ? pin.property.crimeIndex / 100 :
                pin.property.aiScore / 100
              const hue = heatMap === "crime" ? 0 : 142
              return (
                <div
                  key={i}
                  className="absolute rounded-full blur-xl"
                  style={{
                    left: `${pin.x}%`,
                    top: `${pin.y}%`,
                    width: `${60 + value * 40}px`,
                    height: `${60 + value * 40}px`,
                    transform: "translate(-50%, -50%)",
                    background: `hsla(${hue}, 80%, 50%, ${0.2 + value * 0.5})`,
                  }}
                />
              )
            })}
          </div>
        )}

        {/* Property pins */}
        <div
          className="absolute inset-0 transition-transform duration-300"
          style={{
            transform: `scale(${zoom}) translate(${pan.x}px, ${pan.y}px)`,
          }}
        >
          {pinPositions.map((pin) => (
            <PropertyPin
              key={pin.property.id}
              property={pin.property}
              isSelected={selectedProperty?.id === pin.property.id}
              onClick={() => onSelectProperty?.(pin.property)}
              style={{ left: `${pin.x}%`, top: `${pin.y}%`, transform: "translate(-50%, -50%)" }}
            />
          ))}
        </div>
      </div>

      {/* Map controls */}
      <div className="absolute top-4 left-4 z-30 flex flex-col gap-2">
        <div className="bg-zinc-900/90 backdrop-blur-sm border border-zinc-700 rounded-lg p-1 flex flex-col gap-1">
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setZoom(Math.min(3, zoom + 0.3))}>
            <ZoomIn className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => setZoom(Math.max(0.5, zoom - 0.3))}>
            <ZoomOut className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => { setZoom(1); setPan({ x: 0, y: 0 }) }}>
            <Navigation className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Heat map selector */}
      <div className="absolute top-4 right-4 z-30">
        <div className="bg-zinc-900/90 backdrop-blur-sm border border-zinc-700 rounded-lg p-2">
          <div className="flex items-center gap-1.5 mb-2 text-xs text-zinc-400">
            <Layers className="w-3 h-3" />
            Heat Maps
          </div>
          <div className="flex flex-col gap-1">
            {heatMaps.map((hm) => (
              <button
                key={hm.id}
                onClick={() => setHeatMap(heatMap === hm.id ? null : hm.id)}
                className={`px-2 py-1 text-[11px] rounded font-medium transition-colors cursor-pointer ${
                  heatMap === hm.id
                    ? "bg-emerald-600/20 text-emerald-400"
                    : "text-zinc-400 hover:text-white hover:bg-zinc-800"
                }`}
              >
                {hm.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="absolute bottom-4 left-4 z-30 bg-zinc-900/90 backdrop-blur-sm border border-zinc-700 rounded-lg p-3">
        <div className="text-[10px] text-zinc-400 mb-2 font-medium">AI SCORE</div>
        <div className="flex items-center gap-2 text-[10px]">
          <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-emerald-500" /> 80+</div>
          <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-cyan-500" /> 60+</div>
          <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-amber-500" /> 40+</div>
          <div className="flex items-center gap-1"><div className="w-3 h-3 rounded-full bg-zinc-600" /> &lt;40</div>
        </div>
      </div>

      {/* Property count */}
      <div className="absolute bottom-4 right-4 z-30 bg-zinc-900/90 backdrop-blur-sm border border-zinc-700 rounded-lg px-3 py-2">
        <div className="flex items-center gap-2">
          <MapPin className="w-3 h-3 text-emerald-500" />
          <span className="text-xs text-zinc-400">
            <span className="text-emerald-400 font-bold">{properties.length}</span> properties
          </span>
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 pulse-live" />
        </div>
      </div>

      {/* Selected property popup */}
      {selectedProperty && (
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-30 w-80 bg-zinc-900 border border-zinc-700 rounded-xl shadow-2xl p-4">
          <div className="flex gap-3">
            <img src={selectedProperty.image} alt="" className="w-20 h-20 rounded-lg object-cover" />
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-bold text-white truncate">{selectedProperty.name}</h4>
              <p className="text-xs text-zinc-400">{selectedProperty.city}, {selectedProperty.state}</p>
              <div className="text-lg font-bold text-emerald-400 mt-1">{formatCurrency(selectedProperty.price)}</div>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-2 mt-3">
            <div className="text-center p-1.5 bg-zinc-800 rounded">
              <div className="text-[10px] text-zinc-500">Cap</div>
              <div className="text-xs font-bold text-emerald-400">{selectedProperty.capRate}%</div>
            </div>
            <div className="text-center p-1.5 bg-zinc-800 rounded">
              <div className="text-[10px] text-zinc-500">CoC</div>
              <div className="text-xs font-bold text-cyan-400">{selectedProperty.cashOnCash}%</div>
            </div>
            <div className="text-center p-1.5 bg-zinc-800 rounded">
              <div className="text-[10px] text-zinc-500">NOI</div>
              <div className="text-xs font-bold text-white">{formatCurrency(selectedProperty.noi)}</div>
            </div>
            <div className="text-center p-1.5 bg-zinc-800 rounded">
              <div className="text-[10px] text-zinc-500">AI</div>
              <div className="text-xs font-bold text-amber-400">{selectedProperty.aiScore}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
