"use client"

import { TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight, MapPin } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { DashboardHeader } from "@/components/layout/dashboard-header"
import { mockMarkets } from "@/lib/mock-data"
import { formatCurrency, formatPercent } from "@/lib/utils"

export default function MarketsPage() {
  return (
    <div className="p-6">
      <DashboardHeader
        title="Market Intelligence"
        description="Track growth metrics and trends across top investment markets"
      />

      {/* Top metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card>
          <CardContent className="p-4">
            <div className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Highest Rent Growth</div>
            <div className="text-xl font-bold text-emerald-400">+11.2%</div>
            <div className="text-sm text-zinc-400">Miami-Fort Lauderdale, FL</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Fastest Population Growth</div>
            <div className="text-xl font-bold text-cyan-400">+4.2%</div>
            <div className="text-sm text-zinc-400">Austin-Round Rock, TX</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-xs text-zinc-500 uppercase tracking-wider mb-1">Best Avg Cap Rate</div>
            <div className="text-xl font-bold text-amber-400">6.5%</div>
            <div className="text-sm text-zinc-400">Las Vegas-Henderson, NV</div>
          </CardContent>
        </Card>
      </div>

      {/* Markets table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Market Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-xs text-zinc-500 uppercase tracking-wider border-b border-zinc-800">
                  <th className="text-left p-3">Metro Area</th>
                  <th className="text-right p-3">Median Price</th>
                  <th className="text-right p-3">Avg Cap Rate</th>
                  <th className="text-right p-3">Rent Growth</th>
                  <th className="text-right p-3">Population Growth</th>
                  <th className="text-right p-3">Job Growth</th>
                  <th className="text-right p-3">Volatility</th>
                  <th className="text-right p-3">Rating</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/50">
                {mockMarkets
                  .sort((a, b) => b.rentGrowth - a.rentGrowth)
                  .map((m) => {
                    const score = (m.rentGrowth + m.populationGrowth + m.jobGrowth) / 3
                    return (
                      <tr key={m.id} className="hover:bg-zinc-800/30 transition-colors">
                        <td className="p-3">
                          <div className="flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-emerald-500" />
                            <div>
                              <div className="text-sm font-medium text-white">{m.metro}</div>
                              <div className="text-xs text-zinc-500">{m.state}</div>
                            </div>
                          </div>
                        </td>
                        <td className="p-3 text-sm text-white text-right">{formatCurrency(m.medianPrice)}</td>
                        <td className="p-3 text-sm text-emerald-400 text-right font-medium">{formatPercent(m.avgCapRate)}</td>
                        <td className="p-3 text-right">
                          <span className="inline-flex items-center gap-0.5 text-sm font-medium text-emerald-400">
                            <ArrowUpRight className="w-3 h-3" />
                            {formatPercent(m.rentGrowth)}
                          </span>
                        </td>
                        <td className="p-3 text-right">
                          <span className="inline-flex items-center gap-0.5 text-sm font-medium text-cyan-400">
                            <ArrowUpRight className="w-3 h-3" />
                            {formatPercent(m.populationGrowth)}
                          </span>
                        </td>
                        <td className="p-3 text-right">
                          <span className="inline-flex items-center gap-0.5 text-sm font-medium text-cyan-400">
                            <ArrowUpRight className="w-3 h-3" />
                            {formatPercent(m.jobGrowth)}
                          </span>
                        </td>
                        <td className="p-3 text-right">
                          <Badge variant={m.volatilityIndex <= 30 ? "default" : m.volatilityIndex <= 40 ? "warning" : "destructive"}>
                            {m.volatilityIndex}
                          </Badge>
                        </td>
                        <td className="p-3 text-right">
                          <Badge variant={score >= 5 ? "default" : score >= 3.5 ? "warning" : "destructive"}>
                            {score >= 5 ? "Strong Buy" : score >= 3.5 ? "Buy" : "Hold"}
                          </Badge>
                        </td>
                      </tr>
                    )
                  })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Market heatmap placeholder */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Rent Growth by Market</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {mockMarkets
                .sort((a, b) => b.rentGrowth - a.rentGrowth)
                .map((m) => (
                  <div key={m.id} className="flex items-center gap-3">
                    <span className="text-xs text-zinc-400 w-40 truncate">{m.metro}</span>
                    <div className="flex-1 h-3 bg-zinc-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-emerald-600 to-emerald-400 rounded-full"
                        style={{ width: `${(m.rentGrowth / 12) * 100}%` }}
                      />
                    </div>
                    <span className="text-xs text-emerald-400 font-medium w-12 text-right">+{formatPercent(m.rentGrowth)}</span>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Job Growth by Market</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {mockMarkets
                .sort((a, b) => b.jobGrowth - a.jobGrowth)
                .map((m) => (
                  <div key={m.id} className="flex items-center gap-3">
                    <span className="text-xs text-zinc-400 w-40 truncate">{m.metro}</span>
                    <div className="flex-1 h-3 bg-zinc-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-cyan-600 to-cyan-400 rounded-full"
                        style={{ width: `${(m.jobGrowth / 10) * 100}%` }}
                      />
                    </div>
                    <span className="text-xs text-cyan-400 font-medium w-12 text-right">+{formatPercent(m.jobGrowth)}</span>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
