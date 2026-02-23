"use client"

import { useState } from "react"
import {
  TrendingUp, TrendingDown, DollarSign, Brain, AlertTriangle,
  PieChart, Calculator, Building2, Shield, Percent
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { formatCurrency, formatPercent } from "@/lib/utils"
import type { Property } from "@/types"

interface DealAnalyzerProps {
  property: Property
}

function MetricCard({
  label,
  value,
  subLabel,
  icon: Icon,
  color = "emerald",
}: {
  label: string
  value: string
  subLabel?: string
  icon: React.ElementType
  color?: "emerald" | "cyan" | "amber" | "red" | "purple"
}) {
  const colors = {
    emerald: "text-emerald-400 bg-emerald-400/10",
    cyan: "text-cyan-400 bg-cyan-400/10",
    amber: "text-amber-400 bg-amber-400/10",
    red: "text-red-400 bg-red-400/10",
    purple: "text-purple-400 bg-purple-400/10",
  }
  return (
    <div className="p-4 bg-zinc-800/50 rounded-xl border border-zinc-700/50">
      <div className="flex items-center justify-between mb-2">
        <span className="text-xs text-zinc-500 uppercase tracking-wider">{label}</span>
        <div className={`p-1.5 rounded-lg ${colors[color]}`}>
          <Icon className="w-3.5 h-3.5" />
        </div>
      </div>
      <div className={`text-xl font-bold ${colors[color].split(" ")[0]}`}>{value}</div>
      {subLabel && <div className="text-[11px] text-zinc-500 mt-1">{subLabel}</div>}
    </div>
  )
}

function ScoreGauge({ score, label }: { score: number; label: string }) {
  const color =
    score >= 80 ? "#10b981" :
    score >= 60 ? "#06b6d4" :
    score >= 40 ? "#f59e0b" :
    "#ef4444"

  const circumference = 2 * Math.PI * 40
  const offset = circumference - (score / 100) * circumference

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-24 h-24">
        <svg className="w-24 h-24 -rotate-90" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="40" fill="none" stroke="#27272a" strokeWidth="8" />
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="none"
            stroke={color}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="transition-all duration-1000"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-2xl font-bold text-white">{score}</span>
        </div>
      </div>
      <span className="text-xs text-zinc-400 mt-2">{label}</span>
    </div>
  )
}

export function DealAnalyzer({ property }: DealAnalyzerProps) {
  const [downPayment, setDownPayment] = useState(25)
  const [interestRate, setInterestRate] = useState(7.0)
  const [loanTerm, setLoanTerm] = useState(30)
  const [rentGrowthAssumption, setRentGrowthAssumption] = useState(3)
  const [expenseGrowth, setExpenseGrowth] = useState(2)

  const loanAmount = property.price * (1 - downPayment / 100)
  const monthlyRate = interestRate / 100 / 12
  const numPayments = loanTerm * 12
  const monthlyPayment = loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, numPayments)) / (Math.pow(1 + monthlyRate, numPayments) - 1)
  const annualDebtService = monthlyPayment * 12
  const cashFlow = property.noi - annualDebtService
  const actualCashOnCash = (cashFlow / (property.price * (downPayment / 100))) * 100

  return (
    <div className="space-y-6">
      {/* Score Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="w-5 h-5 text-emerald-500" />
            AI Deal Score
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-around">
            <ScoreGauge score={property.aiScore} label="Overall AI Score" />
            <ScoreGauge score={100 - property.riskScore} label="Safety Score" />
            <ScoreGauge score={Math.round(property.growthScore)} label="Growth Score" />
          </div>
          <div className="mt-4 p-3 bg-zinc-800/50 rounded-lg border border-zinc-700/50">
            <div className="flex items-start gap-2">
              <Brain className="w-4 h-4 text-emerald-500 mt-0.5" />
              <div className="text-sm text-zinc-300">
                {property.aiScore >= 80
                  ? "This property shows strong investment potential with favorable financials and growth indicators. The risk profile is acceptable for most investment strategies."
                  : property.aiScore >= 60
                  ? "This property has moderate investment potential. Consider the highlighted risk factors before proceeding. Value-add strategies could improve returns."
                  : "This property carries above-average risk. Detailed due diligence is recommended. Financials may require significant improvement to meet target returns."}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Financial Metrics Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <MetricCard label="Cap Rate" value={formatPercent(property.capRate)} icon={Percent} color="emerald" subLabel="Net Operating Income / Price" />
        <MetricCard label="Cash-on-Cash" value={formatPercent(actualCashOnCash)} icon={DollarSign} color="cyan" subLabel={`${downPayment}% down payment`} />
        <MetricCard label="NOI" value={formatCurrency(property.noi)} icon={TrendingUp} color="emerald" subLabel="Annual net operating income" />
        <MetricCard label="DSCR" value={`${property.dscr}x`} icon={Shield} color={property.dscr >= 1.25 ? "emerald" : "red"} subLabel="Debt service coverage" />
        <MetricCard label="IRR" value={formatPercent(property.irr)} icon={TrendingUp} color="purple" subLabel="5-year projected" />
        <MetricCard label="GRM" value={`${property.grm}x`} icon={Calculator} color="cyan" subLabel="Gross rent multiplier" />
        <MetricCard label="Gross Yield" value={formatPercent(property.grossYield)} icon={PieChart} color="amber" subLabel="Annual gross income / price" />
        <MetricCard label="Equity Potential" value={formatPercent(property.equityPotential)} icon={TrendingUp} color="emerald" subLabel={`ARV: ${formatCurrency(property.arv)}`} />
      </div>

      {/* Editable Assumptions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calculator className="w-5 h-5 text-cyan-500" />
            Underwriting Assumptions
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-zinc-400">Down Payment</span>
                <span className="text-white font-medium">{downPayment}%</span>
              </div>
              <Slider value={[downPayment]} min={5} max={50} step={5} onValueChange={([v]) => setDownPayment(v)} />
              <div className="text-xs text-zinc-500 mt-1">{formatCurrency(property.price * (downPayment / 100))}</div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-zinc-400">Interest Rate</span>
                <span className="text-white font-medium">{interestRate}%</span>
              </div>
              <Slider value={[interestRate]} min={3} max={12} step={0.25} onValueChange={([v]) => setInterestRate(v)} />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-zinc-400">Loan Term</span>
                <span className="text-white font-medium">{loanTerm} years</span>
              </div>
              <Slider value={[loanTerm]} min={5} max={30} step={5} onValueChange={([v]) => setLoanTerm(v)} />
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-zinc-400">Rent Growth Assumption</span>
                <span className="text-white font-medium">{rentGrowthAssumption}%/yr</span>
              </div>
              <Slider value={[rentGrowthAssumption]} min={0} max={10} step={0.5} onValueChange={([v]) => setRentGrowthAssumption(v)} />
            </div>
          </div>

          {/* Calculated results */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-4 border-t border-zinc-800">
            <div className="text-center p-3 bg-zinc-800/50 rounded-lg">
              <div className="text-xs text-zinc-500">Monthly Payment</div>
              <div className="text-lg font-bold text-white">{formatCurrency(Math.round(monthlyPayment))}</div>
            </div>
            <div className="text-center p-3 bg-zinc-800/50 rounded-lg">
              <div className="text-xs text-zinc-500">Annual Debt Service</div>
              <div className="text-lg font-bold text-white">{formatCurrency(Math.round(annualDebtService))}</div>
            </div>
            <div className="text-center p-3 bg-zinc-800/50 rounded-lg">
              <div className="text-xs text-zinc-500">Annual Cash Flow</div>
              <div className={`text-lg font-bold ${cashFlow >= 0 ? "text-emerald-400" : "text-red-400"}`}>
                {formatCurrency(Math.round(cashFlow))}
              </div>
            </div>
            <div className="text-center p-3 bg-zinc-800/50 rounded-lg">
              <div className="text-xs text-zinc-500">Loan Amount</div>
              <div className="text-lg font-bold text-white">{formatCurrency(Math.round(loanAmount))}</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Risk Assessment */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-500" />
            Risk Assessment
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { label: "Insurance Risk", value: property.insuranceRisk },
              { label: "Natural Disaster Risk", value: property.naturalDisasterRisk },
              { label: "Market Volatility", value: property.marketVolatility },
              { label: "Tenant Stability", value: property.tenantStability, inverted: true },
              { label: "Vacancy Trend", value: Math.max(0, property.vacancyTrend * 10 + 50) },
            ].map((risk) => {
              const displayValue = risk.inverted ? 100 - risk.value : risk.value
              const color =
                displayValue <= 30 ? "bg-emerald-500" :
                displayValue <= 60 ? "bg-amber-500" :
                "bg-red-500"
              return (
                <div key={risk.label} className="flex items-center gap-3">
                  <span className="text-sm text-zinc-400 w-44">{risk.label}</span>
                  <div className="flex-1 h-2 bg-zinc-800 rounded-full overflow-hidden">
                    <div className={`h-full ${color} rounded-full transition-all duration-500`} style={{ width: `${risk.value}%` }} />
                  </div>
                  <span className="text-sm text-zinc-300 w-12 text-right">{risk.value}</span>
                </div>
              )
            })}
          </div>
        </CardContent>
      </Card>

      {/* Market Context */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-cyan-500" />
            Market Context
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-3 bg-zinc-800/50 rounded-lg">
              <div className="text-xs text-zinc-500 mb-1">Population Growth</div>
              <div className={`text-xl font-bold ${property.populationGrowth >= 0 ? "text-emerald-400" : "text-red-400"}`}>
                {property.populationGrowth >= 0 ? "+" : ""}{formatPercent(property.populationGrowth)}
              </div>
            </div>
            <div className="text-center p-3 bg-zinc-800/50 rounded-lg">
              <div className="text-xs text-zinc-500 mb-1">Rent Growth</div>
              <div className={`text-xl font-bold ${property.rentGrowth >= 0 ? "text-emerald-400" : "text-red-400"}`}>
                {property.rentGrowth >= 0 ? "+" : ""}{formatPercent(property.rentGrowth)}
              </div>
            </div>
            <div className="text-center p-3 bg-zinc-800/50 rounded-lg">
              <div className="text-xs text-zinc-500 mb-1">Job Growth</div>
              <div className={`text-xl font-bold ${property.jobGrowth >= 0 ? "text-emerald-400" : "text-red-400"}`}>
                {property.jobGrowth >= 0 ? "+" : ""}{formatPercent(property.jobGrowth)}
              </div>
            </div>
            <div className="text-center p-3 bg-zinc-800/50 rounded-lg">
              <div className="text-xs text-zinc-500 mb-1">School Rating</div>
              <div className="text-xl font-bold text-cyan-400">{property.schoolRating}/10</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
