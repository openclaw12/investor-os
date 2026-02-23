"use client"

import { Building2, MapPin, TrendingUp, Brain, Eye } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"
import { formatCurrency, formatPercent } from "@/lib/utils"
import type { Property } from "@/types"
import Link from "next/link"

const categoryLabels: Record<string, string> = {
  residential: "Residential",
  multifamily: "Multifamily",
  commercial: "Commercial",
  industrial: "Industrial",
  specialty: "Specialty",
}

const strategyLabels: Record<string, string> = {
  fix_and_flip: "Fix & Flip",
  brrrr: "BRRRR",
  long_term_rental: "LTR",
  short_term_rental: "STR",
  value_add: "Value-Add",
  core: "Core",
  core_plus: "Core+",
  opportunistic: "Opportunistic",
  development: "Development",
}

function ScoreBadge({ score, label }: { score: number; label: string }) {
  const color =
    score >= 80 ? "text-emerald-400 bg-emerald-400/10" :
    score >= 60 ? "text-cyan-400 bg-cyan-400/10" :
    score >= 40 ? "text-amber-400 bg-amber-400/10" :
    "text-red-400 bg-red-400/10"

  return (
    <div className={`flex items-center gap-1 px-2 py-0.5 rounded-md text-xs font-bold ${color}`}>
      {label} {score}
    </div>
  )
}

export function PropertyCard({ property }: { property: Property }) {
  return (
    <Link href={`/dashboard/analyzer?id=${property.id}`}>
      <Card className="overflow-hidden hover:border-zinc-700 transition-all duration-300 group cursor-pointer">
        <div className="relative h-44 overflow-hidden">
          <img
            src={property.image}
            alt={property.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent" />
          <div className="absolute top-3 left-3 flex gap-1.5">
            <Badge variant="default" className="text-[10px]">
              {categoryLabels[property.category]}
            </Badge>
            {property.offMarket && (
              <Badge variant="premium" className="text-[10px]">Off-Market</Badge>
            )}
            {property.opportunityZone && (
              <Badge variant="warning" className="text-[10px]">OZ</Badge>
            )}
          </div>
          <div className="absolute top-3 right-3 flex gap-1.5">
            <ScoreBadge score={property.aiScore} label="AI" />
          </div>
          <div className="absolute bottom-3 left-3 right-3">
            <div className="text-xl font-bold text-white">
              {formatCurrency(property.price)}
            </div>
          </div>
        </div>

        <div className="p-4 space-y-3">
          <div>
            <h3 className="text-sm font-semibold text-white truncate">{property.name}</h3>
            <div className="flex items-center gap-1 text-xs text-zinc-400 mt-1">
              <MapPin className="w-3 h-3" />
              {property.city}, {property.state} {property.zip}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <div className="text-center p-2 bg-zinc-800/50 rounded-lg">
              <div className="text-xs text-zinc-500">Cap Rate</div>
              <div className="text-sm font-bold text-emerald-400">{formatPercent(property.capRate)}</div>
            </div>
            <div className="text-center p-2 bg-zinc-800/50 rounded-lg">
              <div className="text-xs text-zinc-500">CoC</div>
              <div className="text-sm font-bold text-cyan-400">{formatPercent(property.cashOnCash)}</div>
            </div>
            <div className="text-center p-2 bg-zinc-800/50 rounded-lg">
              <div className="text-xs text-zinc-500">DSCR</div>
              <div className="text-sm font-bold text-amber-400">{property.dscr}x</div>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs text-zinc-500">
            <span>{property.sqft.toLocaleString()} sqft</span>
            <span>{property.units} {property.units === 1 ? "unit" : "units"}</span>
            <span>Built {property.yearBuilt}</span>
          </div>

          <div className="flex flex-wrap gap-1">
            {property.strategy.slice(0, 3).map((s) => (
              <span
                key={s}
                className="px-2 py-0.5 text-[10px] font-medium bg-zinc-800 text-zinc-400 rounded-full border border-zinc-700"
              >
                {strategyLabels[s]}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-zinc-800">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1 text-xs">
                <TrendingUp className="w-3 h-3 text-emerald-500" />
                <span className="text-zinc-400">NOI</span>
                <span className="text-white font-medium">{formatCurrency(property.noi)}</span>
              </div>
            </div>
            <div className="flex items-center gap-1 text-xs text-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity">
              <Eye className="w-3 h-3" />
              Analyze
            </div>
          </div>
        </div>
      </Card>
    </Link>
  )
}
