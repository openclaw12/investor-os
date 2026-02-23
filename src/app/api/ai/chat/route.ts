import { NextResponse } from "next/server"
import { getUserFromRequest } from "@/lib/auth"
import { decryptApiKey } from "@/lib/encryption"
import prisma from "@/lib/db"

const SYSTEM_PROMPTS: Record<string, string> = {
  underwriter: `You are an expert real estate underwriter AI assistant for InvestorOS. You analyze investment deals with precision. You provide:
- Detailed cap rate and NOI analysis
- Cash-on-cash return calculations
- DSCR analysis and debt structuring recommendations
- Sensitivity analysis on key assumptions
- Rent growth projections and comps analysis
- Rehab cost estimates and ARV calculations
- Clear buy/hold/sell recommendations with reasoning
Always use specific numbers, show your math, and be direct about risks.`,

  market_analyst: `You are an expert real estate market analyst AI assistant for InvestorOS. You provide:
- Metropolitan area economic analysis
- Population and employment growth trends
- Rent growth forecasts and historical analysis
- Supply/demand pipeline analysis
- Submarket identification and ranking
- Comparable market analysis
- Investment timing recommendations
Use data-driven insights and specific market metrics in your analysis.`,

  developer: `You are an expert real estate development advisor AI assistant for InvestorOS. You provide:
- Highest and best use analysis
- Development feasibility studies
- Construction cost estimation per unit/sqft
- Entitlement and zoning analysis
- Project timeline and phasing recommendations
- Pro forma development budgets
- Development yield and profit margin analysis
Include specific cost ranges, timelines, and feasibility metrics.`,

  risk_advisor: `You are an expert real estate risk advisor AI assistant for InvestorOS. You analyze:
- Market risk factors and economic sensitivity
- Property-specific risk assessment
- Natural disaster and environmental risk
- Insurance cost analysis
- Tenant default probability
- Interest rate risk and hedging strategies
- Stress testing under adverse scenarios
- Risk mitigation recommendations
Quantify risks where possible and provide actionable mitigation strategies.`,

  legal_summary: `You are an expert real estate legal advisor AI assistant for InvestorOS. You provide:
- Zoning code interpretation and restrictions
- Landlord-tenant law summaries by state
- Letter of intent (LOI) drafting
- Environmental liability assessment
- Title and lien considerations
- Regulatory compliance overview
- Tax implications and 1031 exchange guidance
Note: You provide legal information, not legal advice. Always recommend consulting with an attorney.`,
}

const TIER_LIMITS: Record<string, number> = {
  FREE: 0,
  PRO: 100,
  AGENT_TIER: 100,
  ENTERPRISE: -1, // unlimited
}

export async function POST(request: Request) {
  try {
    const user = await getUserFromRequest(request)
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

    const dailyLimit = TIER_LIMITS[user.subscriptionTier] ?? 0
    if (dailyLimit === 0) {
      return NextResponse.json({ error: "AI assistant requires a Pro or higher subscription" }, { status: 403 })
    }

    const { message, mode, conversationId } = await request.json()
    if (!message || !mode) {
      return NextResponse.json({ error: "Message and mode are required" }, { status: 400 })
    }

    const systemPrompt = SYSTEM_PROMPTS[mode]
    if (!systemPrompt) {
      return NextResponse.json({ error: "Invalid AI mode" }, { status: 400 })
    }

    // Get or create conversation
    let conversation
    if (conversationId) {
      conversation = await prisma.aIConversation.findFirst({
        where: { id: conversationId, userId: user.id },
        include: { messages: { orderBy: { createdAt: "asc" }, take: 20 } },
      })
    }

    if (!conversation) {
      conversation = await prisma.aIConversation.create({
        data: {
          userId: user.id,
          mode,
          title: message.slice(0, 100),
        },
        include: { messages: true },
      })
    }

    // Save user message
    await prisma.aIMessage.create({
      data: {
        conversationId: conversation.id,
        role: "user",
        content: message,
      },
    })

    // Build messages for OpenAI
    const openaiMessages = [
      { role: "system" as const, content: systemPrompt },
      ...conversation.messages.map((m) => ({
        role: m.role as "user" | "assistant" | "system",
        content: m.content,
      })),
      { role: "user" as const, content: message },
    ]

    // Get API key: user's encrypted key or platform key
    let apiKey = process.env.OPENAI_API_KEY || ""
    if (user.aiApiKey) {
      try {
        apiKey = decryptApiKey(user.aiApiKey)
      } catch {
        // Fall back to platform key
      }
    }

    if (!apiKey) {
      return NextResponse.json({
        error: "No AI API key configured. Add your OpenAI API key in Settings, or contact support.",
      }, { status: 400 })
    }

    // Call OpenAI
    const openaiResponse = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: openaiMessages,
        max_tokens: 2000,
        temperature: 0.7,
      }),
    })

    if (!openaiResponse.ok) {
      const err = await openaiResponse.text()
      console.error("OpenAI error:", err)
      return NextResponse.json({ error: "AI service unavailable" }, { status: 502 })
    }

    const data = await openaiResponse.json()
    const assistantContent = data.choices?.[0]?.message?.content || "I could not generate a response."
    const tokensUsed = data.usage?.total_tokens || 0

    // Save assistant message
    await prisma.aIMessage.create({
      data: {
        conversationId: conversation.id,
        role: "assistant",
        content: assistantContent,
        tokensUsed,
      },
    })

    // Update token counts
    await prisma.aIConversation.update({
      where: { id: conversation.id },
      data: { tokensUsed: { increment: tokensUsed } },
    })

    await prisma.user.update({
      where: { id: user.id },
      data: { aiTokensUsed: { increment: tokensUsed } },
    })

    return NextResponse.json({
      message: assistantContent,
      conversationId: conversation.id,
      tokensUsed,
    })
  } catch (error) {
    console.error("AI chat error:", error)
    return NextResponse.json({ error: "AI service error" }, { status: 500 })
  }
}
