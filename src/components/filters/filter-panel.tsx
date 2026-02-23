"use client"

import { useState } from "react"
import {
  Filter, ChevronDown, ChevronUp, X, Building2, DollarSign,
  MapPin, Target, AlertTriangle, RotateCcw
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import { cn, formatCurrency } from "@/lib/utils"
import type { FilterState, PropertyCategory, InvestmentStrategy } from "@/types"

const defaultFilters: FilterState = {
  priceMin: 0,
  priceMax: 30_000_000,
  capRateMin: 0,
  capRateMax: 15,
  cashOnCashMin: 0,
  sqftMin: 0,
  sqftMax: 200_000,
  unitsMin: 0,
  unitsMax: 500,
  yearBuiltMin: 1950,
  categories: [],
  types: [],
  strategies: [],
  states: [],
  riskScoreMax: 100,
  aiScoreMin: 0,
  opportunityZone: null,
  offMarket: null,
  occupancyMin: 0,
}

const categories: { value: PropertyCategory; label: string; icon: string }[] = [
  { value: "residential", label: "Residential", icon: "🏠" },
  { value: "multifamily", label: "Multifamily", icon: "🏬" },
  { value: "commercial", label: "Commercial", icon: "🏢" },
  { value: "industrial", label: "Industrial", icon: "🏭" },
  { value: "specialty", label: "Specialty", icon: "🏨" },
]

const investmentStrategies: { value: InvestmentStrategy; label: string }[] = [
  { value: "fix_and_flip", label: "Fix & Flip" },
  { value: "brrrr", label: "BRRRR" },
  { value: "long_term_rental", label: "Long-Term Rental" },
  { value: "short_term_rental", label: "Short-Term Rental" },
  { value: "value_add", label: "Value-Add" },
  { value: "core", label: "Core" },
  { value: "core_plus", label: "Core+" },
  { value: "opportunistic", label: "Opportunistic" },
  { value: "development", label: "Development" },
]

const states = [
  "TX", "FL", "AZ", "TN", "CO", "NC", "GA", "OH", "IN", "NV",
  "OK", "ID", "UT", "CA", "NY", "WA", "OR", "IL", "PA", "MI",
]

interface FilterPanelProps {
  filters: FilterState
  onChange: (filters: FilterState) => void
  resultCount: number
}

function FilterSection({
  title,
  icon: Icon,
  children,
  defaultOpen = false,
}: {
  title: string
  icon: React.ElementType
  children: React.ReactNode
  defaultOpen?: boolean
}) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="border-b border-zinc-800 last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full px-4 py-3 text-sm font-medium text-zinc-300 hover:text-white transition-colors cursor-pointer"
      >
        <span className="flex items-center gap-2">
          <Icon className="w-4 h-4 text-emerald-500" />
          {title}
        </span>
        {open ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
      </button>
      {open && <div className="px-4 pb-4 space-y-3">{children}</div>}
    </div>
  )
}

export function FilterPanel({ filters, onChange, resultCount }: FilterPanelProps) {
  const [isOpen, setIsOpen] = useState(true)

  const activeFilterCount = [
    filters.priceMin > 0 || filters.priceMax < 30_000_000,
    filters.capRateMin > 0,
    filters.cashOnCashMin > 0,
    filters.categories.length > 0,
    filters.strategies.length > 0,
    filters.states.length > 0,
    filters.aiScoreMin > 0,
    filters.riskScoreMax < 100,
    filters.opportunityZone !== null,
    filters.offMarket !== null,
  ].filter(Boolean).length

  const toggleCategory = (cat: PropertyCategory) => {
    const cats = filters.categories.includes(cat)
      ? filters.categories.filter((c) => c !== cat)
      : [...filters.categories, cat]
    onChange({ ...filters, categories: cats })
  }

  const toggleStrategy = (strat: InvestmentStrategy) => {
    const strats = filters.strategies.includes(strat)
      ? filters.strategies.filter((s) => s !== strat)
      : [...filters.strategies, strat]
    onChange({ ...filters, strategies: strats })
  }

  const toggleState = (state: string) => {
    const sts = filters.states.includes(state)
      ? filters.states.filter((s) => s !== state)
      : [...filters.states, state]
    onChange({ ...filters, states: sts })
  }

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-2 px-3 py-2 bg-zinc-900 border border-zinc-800 rounded-lg text-sm text-zinc-400 hover:text-white transition-colors cursor-pointer"
      >
        <Filter className="w-4 h-4" />
        Filters
        {activeFilterCount > 0 && (
          <Badge variant="default" className="text-[10px] px-1.5 py-0">{activeFilterCount}</Badge>
        )}
      </button>
    )
  }

  return (
    <div className="w-80 bg-zinc-900/95 backdrop-blur-sm border border-zinc-800 rounded-xl overflow-hidden flex flex-col max-h-[calc(100vh-8rem)]">
      <div className="flex items-center justify-between px-4 py-3 border-b border-zinc-800">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-emerald-500" />
          <span className="text-sm font-semibold text-white">Filters</span>
          {activeFilterCount > 0 && (
            <Badge variant="default" className="text-[10px] px-1.5 py-0">{activeFilterCount}</Badge>
          )}
        </div>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            className="h-7 px-2 text-xs"
            onClick={() => onChange(defaultFilters)}
          >
            <RotateCcw className="w-3 h-3 mr-1" />
            Reset
          </Button>
          <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setIsOpen(false)}>
            <X className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <FilterSection title="Property Type" icon={Building2} defaultOpen>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => toggleCategory(cat.value)}
                className={cn(
                  "flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer border",
                  filters.categories.includes(cat.value)
                    ? "bg-emerald-600/20 border-emerald-600 text-emerald-400"
                    : "bg-zinc-800/50 border-zinc-700 text-zinc-400 hover:border-zinc-600"
                )}
              >
                <span>{cat.icon}</span>
                {cat.label}
              </button>
            ))}
          </div>
        </FilterSection>

        <FilterSection title="Price Range" icon={DollarSign} defaultOpen>
          <div className="space-y-3">
            <Slider
              value={[filters.priceMin, filters.priceMax]}
              min={0}
              max={30_000_000}
              step={50_000}
              onValueChange={([min, max]) => onChange({ ...filters, priceMin: min, priceMax: max })}
            />
            <div className="flex justify-between text-xs text-zinc-500">
              <span>{formatCurrency(filters.priceMin)}</span>
              <span>{formatCurrency(filters.priceMax)}</span>
            </div>
          </div>
        </FilterSection>

        <FilterSection title="Financial Metrics" icon={DollarSign}>
          <div className="space-y-4">
            <div>
              <label className="text-xs text-zinc-500 mb-1 block">Min Cap Rate</label>
              <Slider
                value={[filters.capRateMin]}
                min={0}
                max={15}
                step={0.5}
                onValueChange={([v]) => onChange({ ...filters, capRateMin: v })}
              />
              <span className="text-xs text-zinc-400">{filters.capRateMin}%+</span>
            </div>
            <div>
              <label className="text-xs text-zinc-500 mb-1 block">Min Cash-on-Cash</label>
              <Slider
                value={[filters.cashOnCashMin]}
                min={0}
                max={30}
                step={1}
                onValueChange={([v]) => onChange({ ...filters, cashOnCashMin: v })}
              />
              <span className="text-xs text-zinc-400">{filters.cashOnCashMin}%+</span>
            </div>
          </div>
        </FilterSection>

        <FilterSection title="Location" icon={MapPin}>
          <div className="flex flex-wrap gap-1.5">
            {states.map((st) => (
              <button
                key={st}
                onClick={() => toggleState(st)}
                className={cn(
                  "px-2 py-1 rounded text-xs font-medium transition-all cursor-pointer border",
                  filters.states.includes(st)
                    ? "bg-emerald-600/20 border-emerald-600 text-emerald-400"
                    : "bg-zinc-800/50 border-zinc-700 text-zinc-400 hover:border-zinc-600"
                )}
              >
                {st}
              </button>
            ))}
          </div>
          <div className="flex gap-2 mt-2">
            <button
              onClick={() => onChange({ ...filters, opportunityZone: filters.opportunityZone === true ? null : true })}
              className={cn(
                "flex-1 px-2 py-1.5 rounded text-xs font-medium transition-all cursor-pointer border text-center",
                filters.opportunityZone === true
                  ? "bg-amber-600/20 border-amber-600 text-amber-400"
                  : "bg-zinc-800/50 border-zinc-700 text-zinc-400 hover:border-zinc-600"
              )}
            >
              Opportunity Zone
            </button>
            <button
              onClick={() => onChange({ ...filters, offMarket: filters.offMarket === true ? null : true })}
              className={cn(
                "flex-1 px-2 py-1.5 rounded text-xs font-medium transition-all cursor-pointer border text-center",
                filters.offMarket === true
                  ? "bg-purple-600/20 border-purple-600 text-purple-400"
                  : "bg-zinc-800/50 border-zinc-700 text-zinc-400 hover:border-zinc-600"
              )}
            >
              Off-Market
            </button>
          </div>
        </FilterSection>

        <FilterSection title="Investment Strategy" icon={Target}>
          <div className="flex flex-wrap gap-1.5">
            {investmentStrategies.map((strat) => (
              <button
                key={strat.value}
                onClick={() => toggleStrategy(strat.value)}
                className={cn(
                  "px-2.5 py-1 rounded-lg text-xs font-medium transition-all cursor-pointer border",
                  filters.strategies.includes(strat.value)
                    ? "bg-emerald-600/20 border-emerald-600 text-emerald-400"
                    : "bg-zinc-800/50 border-zinc-700 text-zinc-400 hover:border-zinc-600"
                )}
              >
                {strat.label}
              </button>
            ))}
          </div>
        </FilterSection>

        <FilterSection title="AI & Risk Scores" icon={AlertTriangle}>
          <div className="space-y-4">
            <div>
              <label className="text-xs text-zinc-500 mb-1 block">Min AI Score</label>
              <Slider
                value={[filters.aiScoreMin]}
                min={0}
                max={100}
                step={5}
                onValueChange={([v]) => onChange({ ...filters, aiScoreMin: v })}
              />
              <span className="text-xs text-zinc-400">{filters.aiScoreMin}+</span>
            </div>
            <div>
              <label className="text-xs text-zinc-500 mb-1 block">Max Risk Score</label>
              <Slider
                value={[filters.riskScoreMax]}
                min={0}
                max={100}
                step={5}
                onValueChange={([v]) => onChange({ ...filters, riskScoreMax: v })}
              />
              <span className="text-xs text-zinc-400">{filters.riskScoreMax} max</span>
            </div>
          </div>
        </FilterSection>
      </div>

      <div className="px-4 py-3 border-t border-zinc-800 bg-zinc-900">
        <div className="text-xs text-zinc-500 text-center">
          <span className="text-emerald-400 font-semibold">{resultCount}</span> properties match
        </div>
      </div>
    </div>
  )
}

export { defaultFilters }
