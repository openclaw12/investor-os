"use client"

import { useState } from "react"
import {
  PieChart, TrendingUp, TrendingDown, DollarSign, Building2,
  Plus, ArrowUpRight, ArrowDownRight
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { DashboardHeader } from "@/components/layout/dashboard-header"
import { formatCurrency, formatPercent } from "@/lib/utils"

const portfolioStats = {
  totalValue: 8_450_000,
  totalEquity: 3_200_000,
  monthlyIncome: 42_500,
  annualReturn: 14.2,
  totalProperties: 8,
  avgCapRate: 7.1,
  avgOccupancy: 94.5,
  totalNoi: 485_000,
}

const properties = [
  { name: "Oakwood Apartments", type: "Multifamily", city: "Austin, TX", value: 2_800_000, equity: 1_100_000, noi: 196_000, capRate: 7.0, occupancy: 96, monthlyRent: 22_400, change: 4.2 },
  { name: "Commerce Park Office", type: "Commercial", city: "Dallas, TX", value: 1_950_000, equity: 780_000, noi: 136_500, capRate: 7.0, occupancy: 88, monthlyRent: 14_200, change: -1.3 },
  { name: "Sunset Strip Center", type: "Retail", city: "Phoenix, AZ", value: 1_200_000, equity: 480_000, noi: 84_000, capRate: 7.0, occupancy: 92, monthlyRent: 9_800, change: 2.8 },
  { name: "Industrial Flex 42", type: "Industrial", city: "Nashville, TN", value: 850_000, equity: 340_000, noi: 68_000, capRate: 8.0, occupancy: 100, monthlyRent: 7_100, change: 5.1 },
  { name: "Pine Street Duplex", type: "Residential", city: "Charlotte, NC", value: 425_000, equity: 170_000, noi: 25_500, capRate: 6.0, occupancy: 100, monthlyRent: 3_200, change: 3.4 },
  { name: "Maple Court Quad", type: "Residential", city: "Tampa, FL", value: 575_000, equity: 230_000, noi: 40_250, capRate: 7.0, occupancy: 100, monthlyRent: 4_600, change: 2.1 },
  { name: "Storage King 7", type: "Self Storage", city: "Atlanta, GA", value: 650_000, equity: 260_000, noi: 52_000, capRate: 8.0, occupancy: 89, monthlyRent: 5_200, change: 6.3 },
]

export default function PortfolioPage() {
  return (
    <div className="p-6">
      <DashboardHeader
        title="Portfolio Tracker"
        description="Monitor your real estate investment performance"
        action={
          <Button size="sm">
            <Plus className="w-4 h-4 mr-2" />
            Add Property
          </Button>
        }
      />

      {/* Stats overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-zinc-500 uppercase tracking-wider">Total Value</span>
              <Building2 className="w-4 h-4 text-emerald-500" />
            </div>
            <div className="text-2xl font-bold text-white">{formatCurrency(portfolioStats.totalValue)}</div>
            <div className="flex items-center gap-1 mt-1 text-xs text-emerald-400">
              <ArrowUpRight className="w-3 h-3" /> +12.4% YoY
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-zinc-500 uppercase tracking-wider">Total Equity</span>
              <DollarSign className="w-4 h-4 text-cyan-500" />
            </div>
            <div className="text-2xl font-bold text-white">{formatCurrency(portfolioStats.totalEquity)}</div>
            <div className="flex items-center gap-1 mt-1 text-xs text-emerald-400">
              <ArrowUpRight className="w-3 h-3" /> +18.2% YoY
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-zinc-500 uppercase tracking-wider">Monthly Income</span>
              <TrendingUp className="w-4 h-4 text-emerald-500" />
            </div>
            <div className="text-2xl font-bold text-white">{formatCurrency(portfolioStats.monthlyIncome)}</div>
            <div className="flex items-center gap-1 mt-1 text-xs text-emerald-400">
              <ArrowUpRight className="w-3 h-3" /> +6.8% MoM
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-zinc-500 uppercase tracking-wider">Annual Return</span>
              <PieChart className="w-4 h-4 text-amber-500" />
            </div>
            <div className="text-2xl font-bold text-emerald-400">{formatPercent(portfolioStats.annualReturn)}</div>
            <div className="text-xs text-zinc-400 mt-1">Across {portfolioStats.totalProperties} properties</div>
          </CardContent>
        </Card>
      </div>

      {/* Allocation chart placeholder + metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-base">Portfolio Allocation</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { label: "Multifamily", pct: 33, color: "bg-emerald-500" },
                { label: "Commercial", pct: 23, color: "bg-cyan-500" },
                { label: "Retail", pct: 14, color: "bg-violet-500" },
                { label: "Industrial", pct: 10, color: "bg-amber-500" },
                { label: "Residential", pct: 12, color: "bg-rose-500" },
                { label: "Self Storage", pct: 8, color: "bg-indigo-500" },
              ].map((item) => (
                <div key={item.label}>
                  <div className="flex items-center justify-between text-sm mb-1">
                    <span className="text-zinc-400">{item.label}</span>
                    <span className="text-white font-medium">{item.pct}%</span>
                  </div>
                  <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                    <div className={`h-full ${item.color} rounded-full`} style={{ width: `${item.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Performance Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="text-center p-3 bg-zinc-800/50 rounded-lg">
                <div className="text-xs text-zinc-500">Avg Cap Rate</div>
                <div className="text-xl font-bold text-emerald-400">{formatPercent(portfolioStats.avgCapRate)}</div>
              </div>
              <div className="text-center p-3 bg-zinc-800/50 rounded-lg">
                <div className="text-xs text-zinc-500">Avg Occupancy</div>
                <div className="text-xl font-bold text-cyan-400">{formatPercent(portfolioStats.avgOccupancy)}</div>
              </div>
              <div className="text-center p-3 bg-zinc-800/50 rounded-lg">
                <div className="text-xs text-zinc-500">Total NOI</div>
                <div className="text-xl font-bold text-white">{formatCurrency(portfolioStats.totalNoi)}</div>
              </div>
            </div>
            {/* Simple chart placeholder */}
            <div className="h-48 flex items-end gap-1 px-2">
              {[65, 70, 68, 75, 72, 80, 78, 85, 82, 88, 90, 95].map((v, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <div
                    className="w-full bg-gradient-to-t from-emerald-600 to-emerald-400 rounded-t-sm opacity-80 hover:opacity-100 transition-opacity"
                    style={{ height: `${v}%` }}
                  />
                  <span className="text-[9px] text-zinc-600">{["J","F","M","A","M","J","J","A","S","O","N","D"][i]}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Properties table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Properties</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-xs text-zinc-500 uppercase tracking-wider border-b border-zinc-800">
                  <th className="text-left p-3">Property</th>
                  <th className="text-right p-3">Value</th>
                  <th className="text-right p-3">Equity</th>
                  <th className="text-right p-3">NOI</th>
                  <th className="text-right p-3">Cap Rate</th>
                  <th className="text-right p-3">Occupancy</th>
                  <th className="text-right p-3">Monthly Rent</th>
                  <th className="text-right p-3">Change</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/50">
                {properties.map((p, i) => (
                  <tr key={i} className="hover:bg-zinc-800/30 transition-colors">
                    <td className="p-3">
                      <div className="text-sm font-medium text-white">{p.name}</div>
                      <div className="text-xs text-zinc-500">{p.type} · {p.city}</div>
                    </td>
                    <td className="p-3 text-sm text-white text-right">{formatCurrency(p.value)}</td>
                    <td className="p-3 text-sm text-cyan-400 text-right">{formatCurrency(p.equity)}</td>
                    <td className="p-3 text-sm text-white text-right">{formatCurrency(p.noi)}</td>
                    <td className="p-3 text-sm text-emerald-400 text-right">{formatPercent(p.capRate)}</td>
                    <td className="p-3 text-sm text-white text-right">{p.occupancy}%</td>
                    <td className="p-3 text-sm text-white text-right">{formatCurrency(p.monthlyRent)}</td>
                    <td className="p-3 text-right">
                      <span className={`inline-flex items-center gap-0.5 text-xs font-medium ${p.change >= 0 ? "text-emerald-400" : "text-red-400"}`}>
                        {p.change >= 0 ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                        {Math.abs(p.change)}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
