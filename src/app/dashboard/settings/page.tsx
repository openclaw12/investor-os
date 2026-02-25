"use client"

import { useState } from "react"
import { User, CreditCard, Bell, Key, Check } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { DashboardHeader } from "@/components/layout/dashboard-header"
import { subscriptionTiers } from "@/lib/mock-data"
import { useAuth } from "@/contexts/auth-context"

export default function SettingsPage() {
  const { user, token } = useAuth()
  const [openaiKey, setOpenaiKey] = useState("")
  const [keySaving, setKeySaving] = useState(false)
  const [keySaved, setKeySaved] = useState(false)

  const currentPlan = user?.subscriptionTier?.toLowerCase() || "pro"
  const initials = user
    ? `${user.firstName?.[0] || ""}${user.lastName?.[0] || ""}`.toUpperCase()
    : "?"

  const handleSaveKey = async () => {
    if (!openaiKey.trim()) return
    setKeySaving(true)
    try {
      await fetch("/api/ai/api-key", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ apiKey: openaiKey }),
      })
      setKeySaved(true)
      setOpenaiKey("")
      setTimeout(() => setKeySaved(false), 3000)
    } catch {
      // silent fail
    } finally {
      setKeySaving(false)
    }
  }

  return (
    <div className="p-6 max-w-4xl">
      <DashboardHeader
        title="Settings"
        description="Manage your account, subscription, and preferences"
      />

      {/* Profile */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <User className="w-4 h-4 text-emerald-500" />
            Profile
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center text-xl font-bold text-white">
              {initials}
            </div>
            <div>
              <div className="text-lg font-semibold text-white">
                {user ? `${user.firstName} ${user.lastName}` : "Loading..."}
              </div>
              <div className="text-sm text-zinc-400">{user?.email || ""}</div>
              <Badge variant="default" className="mt-1">{currentPlan} Plan</Badge>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4">
            <div>
              <label className="text-sm text-zinc-400 block mb-1">Full Name</label>
              <Input defaultValue={user ? `${user.firstName} ${user.lastName}` : ""} />
            </div>
            <div>
              <label className="text-sm text-zinc-400 block mb-1">Email</label>
              <Input defaultValue={user?.email || ""} />
            </div>
            <div>
              <label className="text-sm text-zinc-400 block mb-1">Company</label>
              <Input defaultValue={user?.company || ""} />
            </div>
            <div>
              <label className="text-sm text-zinc-400 block mb-1">Phone</label>
              <Input defaultValue={user?.phone || ""} />
            </div>
          </div>
          <Button size="sm">Save Changes</Button>
        </CardContent>
      </Card>

      {/* Subscription */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <CreditCard className="w-4 h-4 text-cyan-500" />
            Subscription
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {subscriptionTiers.map((tier) => (
              <div
                key={tier.id}
                className={`p-4 rounded-xl border transition-all ${
                  currentPlan === tier.id
                    ? "border-emerald-500 bg-emerald-500/5"
                    : "border-zinc-800 bg-zinc-800/30"
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-semibold text-white">{tier.name}</h4>
                  {currentPlan === tier.id && <Badge variant="default">Current</Badge>}
                </div>
                <div className="text-2xl font-bold text-white mb-3">
                  ${tier.price}<span className="text-sm text-zinc-500">/mo</span>
                </div>
                <ul className="space-y-1.5 mb-4">
                  {tier.features.slice(0, 5).map((f, i) => (
                    <li key={i} className="flex items-center gap-2 text-xs text-zinc-400">
                      <Check className="w-3 h-3 text-emerald-500 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Button
                  variant={currentPlan === tier.id ? "secondary" : "outline"}
                  size="sm"
                  className="w-full"
                  disabled={currentPlan === tier.id}
                >
                  {currentPlan === tier.id ? "Current Plan" : "Upgrade"}
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* API Keys */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Key className="w-4 h-4 text-amber-500" />
            AI Provider API Keys
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-zinc-400">Connect your own AI provider keys for enhanced analysis. Keys are encrypted and stored securely.</p>
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <label className="text-sm text-zinc-400 w-32">OpenAI</label>
              <Input
                type="password"
                placeholder="sk-..."
                value={openaiKey}
                onChange={(e) => setOpenaiKey(e.target.value)}
                className="flex-1"
              />
              <Button
                variant="outline"
                size="sm"
                onClick={handleSaveKey}
                disabled={keySaving || !openaiKey.trim()}
              >
                {keySaved ? "Saved!" : keySaving ? "Saving..." : "Save"}
              </Button>
            </div>
            {[
              { name: "Anthropic", placeholder: "sk-ant-..." },
              { name: "Google Gemini", placeholder: "AIza..." },
            ].map((provider) => (
              <div key={provider.name} className="flex items-center gap-3">
                <label className="text-sm text-zinc-400 w-32">{provider.name}</label>
                <Input type="password" placeholder={provider.placeholder} className="flex-1" />
                <Button variant="outline" size="sm">Save</Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Bell className="w-4 h-4 text-purple-500" />
            Notifications
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {[
            { label: "New deals matching your criteria", enabled: true },
            { label: "Market alerts and trends", enabled: true },
            { label: "AI analysis completed", enabled: true },
            { label: "Weekly portfolio report", enabled: false },
            { label: "Product updates and features", enabled: false },
          ].map((item) => (
            <div key={item.label} className="flex items-center justify-between py-2">
              <span className="text-sm text-zinc-300">{item.label}</span>
              <button
                className={`w-10 h-5 rounded-full transition-colors cursor-pointer ${
                  item.enabled ? "bg-emerald-500" : "bg-zinc-700"
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full bg-white shadow transition-transform ${
                    item.enabled ? "translate-x-5" : "translate-x-0.5"
                  }`}
                />
              </button>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
