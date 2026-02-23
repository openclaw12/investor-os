"use client"

import { useState } from "react"
import { Heart, Trash2, FolderOpen } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { DashboardHeader } from "@/components/layout/dashboard-header"
import { PropertyCard } from "@/components/deal/property-card"
import { mockProperties } from "@/lib/mock-data"

export default function SavedDealsPage() {
  const [savedDeals] = useState(() => mockProperties.slice(0, 12))
  const [folder, setFolder] = useState("all")

  const folders = [
    { id: "all", label: "All Saved", count: 12 },
    { id: "favorites", label: "Favorites", count: 5 },
    { id: "analyzing", label: "Analyzing", count: 4 },
    { id: "offers", label: "Making Offers", count: 3 },
  ]

  return (
    <div className="p-6">
      <DashboardHeader
        title="Saved Deals"
        description="Track and organize your prospective investments"
        action={
          <Button variant="outline" size="sm">
            <FolderOpen className="w-4 h-4 mr-2" />
            New Folder
          </Button>
        }
      />

      <div className="flex gap-2 mb-6">
        {folders.map((f) => (
          <button
            key={f.id}
            onClick={() => setFolder(f.id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all cursor-pointer border ${
              folder === f.id
                ? "bg-emerald-600/20 border-emerald-600 text-emerald-400"
                : "bg-zinc-800/50 border-zinc-700 text-zinc-400 hover:border-zinc-600"
            }`}
          >
            {f.label}
            <Badge variant="secondary" className="text-[10px] px-1.5">{f.count}</Badge>
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {savedDeals.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>
    </div>
  )
}
