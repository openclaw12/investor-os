"use client"

import { useState, useRef, useEffect } from "react"
import {
  Brain, Send, Calculator, TrendingUp, Building2, Shield, FileText,
  Sparkles, RotateCcw, Copy, ChevronDown
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import type { AIMode, AIMessage } from "@/types"

const aiModes: { id: AIMode; label: string; icon: React.ElementType; description: string; color: string }[] = [
  { id: "underwriter", label: "Underwriter", icon: Calculator, description: "Analyze deals & create models", color: "emerald" },
  { id: "market_analyst", label: "Market Analyst", icon: TrendingUp, description: "Market data & trends", color: "cyan" },
  { id: "developer", label: "Developer", icon: Building2, description: "Development feasibility", color: "purple" },
  { id: "risk_advisor", label: "Risk Advisor", icon: Shield, description: "Risk analysis & mitigation", color: "amber" },
  { id: "legal_summary", label: "Legal Summary", icon: FileText, description: "Zoning & legal review", color: "red" },
]

const suggestedPrompts: Record<AIMode, string[]> = {
  underwriter: [
    "Analyze this deal's cap rate and suggest if it's overpriced",
    "Create a 5-year cash flow projection",
    "What rent increases would make this deal work?",
    "Calculate the break-even occupancy rate",
  ],
  market_analyst: [
    "What are the key growth indicators for this market?",
    "Compare this market to similar metros",
    "What's the 3-year rent growth forecast?",
    "Identify emerging submarkets nearby",
  ],
  developer: [
    "What's the highest and best use for this land?",
    "Estimate construction costs per unit",
    "Create a development timeline and budget",
    "What entitlements are needed for this project?",
  ],
  risk_advisor: [
    "What are the top 3 risks for this investment?",
    "How does this property perform in a recession?",
    "Analyze the insurance and natural disaster risk",
    "What's the tenant default probability?",
  ],
  legal_summary: [
    "Summarize the zoning restrictions for this property",
    "What are the landlord-tenant laws in this state?",
    "Generate a letter of intent for this property",
    "Review potential environmental liability",
  ],
}

const mockResponses: Record<AIMode, string> = {
  underwriter: `## Deal Analysis Summary

Based on the current financials, here's my assessment:

**Key Metrics:**
- The cap rate of 6.8% is **above market average** (5.2%) for this submarket
- DSCR of 1.35x provides adequate debt service coverage
- Cash-on-cash return of 8.2% exceeds the typical target of 7%

**Strengths:**
- Strong NOI growth potential with below-market rents
- Value-add opportunity through unit renovations
- Favorable debt terms available in current market

**Concerns:**
- Operating expense ratio is higher than comparable properties
- Deferred maintenance may require additional capital expenditure
- Occupancy has trended down 2% over the past quarter

**Recommendation:** This deal scores **72/100** on our AI model. Consider negotiating a 5-8% price reduction to improve the risk-adjusted return profile. The value-add strategy could push IRR to 18%+ if executed within 12 months.`,

  market_analyst: `## Market Intelligence Report

**Market Overview:**
This metro area is experiencing strong fundamentals driven by population in-migration and job growth.

**Key Indicators:**
- Population Growth: +3.8% (Top 15 nationally)
- Job Growth: +5.2% (Led by tech & healthcare)
- Rent Growth: +7.1% YoY
- Vacancy Rate: 4.2% (Below natural vacancy)

**Supply Pipeline:**
- 2,400 units under construction
- 1,800 units in planning/entitlement
- Estimated 18-month absorption period

**Demand Drivers:**
1. Major tech company expanding HQ (2,000+ jobs)
2. New hospital campus under construction
3. University enrollment up 8%

**Forecast:** Expect continued rent growth of 4-6% annually over the next 3 years, with potential moderation as new supply delivers. Strong buy signal for well-located assets.`,

  developer: `## Development Feasibility Analysis

**Site Assessment:**
- Current zoning allows up to 45 units/acre
- Maximum building height: 4 stories
- Parking requirement: 1.5 spaces per unit

**Cost Estimates:**
| Item | Cost |
|------|------|
| Land Acquisition | $2,400,000 |
| Hard Costs | $185/sqft |
| Soft Costs | 18% of hard |
| Contingency | 10% |
| **Total Development** | **$12.8M** |

**Timeline:**
- Entitlements: 4-6 months
- Design & Permitting: 3-4 months
- Construction: 14-18 months
- Lease-up: 6-9 months

**Pro Forma:**
- Stabilized NOI: $1,150,000
- Development Yield: 9.0%
- Estimated Stabilized Value: $16.4M
- Profit Margin: 28%

**Recommendation:** Proceed with entitlement due diligence. The development spread is attractive at current construction costs.`,

  risk_advisor: `## Risk Assessment Report

**Overall Risk Score: 42/100** (Moderate)

### Top Risk Factors:

**1. Market Risk (Low-Medium)**
- Market volatility index: 32
- Strong economic diversification mitigates downturn risk
- Housing supply remains constrained

**2. Property-Specific Risk (Medium)**
- Building age requires capex planning
- Deferred maintenance items identified
- Insurance costs trending upward +12% YoY

**3. Financial Risk (Low)**
- DSCR above 1.25x threshold
- Interest rate risk hedged with fixed-rate debt
- Adequate reserves recommended: 6 months

**4. Natural Disaster Risk (Low)**
- Not in FEMA flood zone
- Seismic risk: minimal
- Wind damage risk: moderate

### Mitigation Strategies:
1. Secure 5-year fixed rate financing
2. Budget $150K for deferred maintenance
3. Obtain comprehensive insurance with business interruption
4. Maintain 90-day cash reserve

**Stress Test:** At 15% vacancy and 3% expense growth, the property still achieves breakeven cash flow.`,

  legal_summary: `## Legal & Zoning Summary

**Property Zoning: C-2 (General Commercial)**

**Permitted Uses:**
- Retail and restaurant
- Office and professional services
- Multi-family residential (by right)
- Mixed-use development
- Medical/dental offices

**Key Restrictions:**
- Maximum FAR: 2.5
- Maximum height: 55 feet
- Setbacks: 15' front, 10' side, 20' rear
- Parking: 1 space per 300 sqft commercial

**Compliance Notes:**
- ADA accessibility requirements apply
- Fire code requires dual egress above 3 stories
- Environmental Phase I recommended (prior commercial use)
- No known liens or encumbrances

**Landlord-Tenant Law Highlights:**
- State follows standard eviction procedures (30-day notice)
- Security deposit limit: 2 months' rent
- Rent control: None (state preemption)
- Required disclosures: Lead paint, flood zone, mold

**Recommendation:** Property is well-suited for the intended use. Recommend Phase I environmental and title search before closing.`,
}

export function AIAssistant() {
  const [mode, setMode] = useState<AIMode>("underwriter")
  const [messages, setMessages] = useState<AIMessage[]>([])
  const [input, setInput] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  const handleSend = () => {
    if (!input.trim()) return

    const userMsg: AIMessage = {
      id: `msg-${Date.now()}`,
      role: "user",
      content: input.trim(),
      mode,
      timestamp: new Date().toISOString(),
    }
    setMessages((prev) => [...prev, userMsg])
    setInput("")
    setIsTyping(true)

    setTimeout(() => {
      const aiMsg: AIMessage = {
        id: `msg-${Date.now() + 1}`,
        role: "assistant",
        content: mockResponses[mode],
        mode,
        timestamp: new Date().toISOString(),
      }
      setMessages((prev) => [...prev, aiMsg])
      setIsTyping(false)
    }, 1500)
  }

  const currentMode = aiModes.find((m) => m.id === mode)!

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)]">
      {/* Mode selector */}
      <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
        {aiModes.map((m) => (
          <button
            key={m.id}
            onClick={() => setMode(m.id)}
            className={cn(
              "flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all whitespace-nowrap cursor-pointer border",
              mode === m.id
                ? "bg-emerald-600/20 border-emerald-600 text-emerald-400"
                : "bg-zinc-800/50 border-zinc-700 text-zinc-400 hover:border-zinc-600 hover:text-white"
            )}
          >
            <m.icon className="w-4 h-4" />
            {m.label}
          </button>
        ))}
      </div>

      {/* Messages area */}
      <div className="flex-1 overflow-y-auto space-y-4 pr-2">
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <div className="w-16 h-16 rounded-2xl bg-emerald-600/10 flex items-center justify-center mb-4">
              <Brain className="w-8 h-8 text-emerald-500" />
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">
              {currentMode.label} Mode
            </h3>
            <p className="text-sm text-zinc-400 max-w-md mb-6">
              {currentMode.description}. Ask me anything about real estate deals, markets, or investment strategies.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 max-w-2xl w-full">
              {suggestedPrompts[mode].map((prompt, i) => (
                <button
                  key={i}
                  onClick={() => setInput(prompt)}
                  className="text-left p-3 bg-zinc-800/50 border border-zinc-700 rounded-lg text-sm text-zinc-400 hover:text-white hover:border-zinc-600 transition-all cursor-pointer"
                >
                  <Sparkles className="w-3 h-3 text-emerald-500 inline mr-2" />
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((msg) => (
          <div key={msg.id} className={cn("flex", msg.role === "user" ? "justify-end" : "justify-start")}>
            <div
              className={cn(
                "max-w-[80%] rounded-2xl px-4 py-3",
                msg.role === "user"
                  ? "bg-emerald-600 text-white"
                  : "bg-zinc-800 border border-zinc-700 text-zinc-200"
              )}
            >
              {msg.role === "assistant" && (
                <div className="flex items-center gap-2 mb-2 pb-2 border-b border-zinc-700">
                  <Brain className="w-4 h-4 text-emerald-500" />
                  <span className="text-xs font-medium text-emerald-400">
                    {aiModes.find((m) => m.id === msg.mode)?.label}
                  </span>
                </div>
              )}
              <div className="text-sm whitespace-pre-wrap leading-relaxed prose prose-invert prose-sm max-w-none">
                {msg.content.split('\n').map((line, i) => {
                  if (line.startsWith('## ')) return <h3 key={i} className="text-base font-bold text-white mt-3 mb-2">{line.replace('## ', '')}</h3>
                  if (line.startsWith('### ')) return <h4 key={i} className="text-sm font-bold text-white mt-2 mb-1">{line.replace('### ', '')}</h4>
                  if (line.startsWith('**') && line.endsWith('**')) return <p key={i} className="font-bold text-white mt-2">{line.replace(/\*\*/g, '')}</p>
                  if (line.startsWith('- ')) return <p key={i} className="ml-4 text-zinc-300">• {line.replace('- ', '')}</p>
                  if (line.startsWith('| ')) return <p key={i} className="font-mono text-xs text-zinc-300">{line}</p>
                  if (line.match(/^\d+\./)) return <p key={i} className="ml-4 text-zinc-300">{line}</p>
                  return <p key={i} className="text-zinc-300">{line}</p>
                })}
              </div>
              {msg.role === "assistant" && (
                <div className="flex items-center gap-2 mt-3 pt-2 border-t border-zinc-700">
                  <Button variant="ghost" size="sm" className="h-7 text-xs text-zinc-500 hover:text-white">
                    <Copy className="w-3 h-3 mr-1" />
                    Copy
                  </Button>
                  <Button variant="ghost" size="sm" className="h-7 text-xs text-zinc-500 hover:text-white">
                    <RotateCcw className="w-3 h-3 mr-1" />
                    Regenerate
                  </Button>
                </div>
              )}
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-zinc-800 border border-zinc-700 rounded-2xl px-4 py-3">
              <div className="flex items-center gap-2">
                <Brain className="w-4 h-4 text-emerald-500 animate-pulse" />
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                  <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                  <div className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input area */}
      <div className="mt-4 border-t border-zinc-800 pt-4">
        <div className="flex gap-2">
          <div className="flex-1 relative">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && handleSend()}
              placeholder={`Ask the ${currentMode.label}...`}
              className="w-full h-12 bg-zinc-800/50 border border-zinc-700 rounded-xl px-4 pr-12 text-sm text-white placeholder:text-zinc-500 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500"
            />
          </div>
          <Button
            onClick={handleSend}
            disabled={!input.trim() || isTyping}
            className="h-12 w-12 rounded-xl"
          >
            <Send className="w-5 h-5" />
          </Button>
        </div>
        <div className="flex items-center justify-between mt-2 text-xs text-zinc-500">
          <span>AI responses are for informational purposes only. Not financial advice.</span>
          <span>Powered by InvestorOS AI</span>
        </div>
      </div>
    </div>
  )
}
