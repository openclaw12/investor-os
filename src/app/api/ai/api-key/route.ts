import { NextResponse } from "next/server"
import { getUserFromRequest } from "@/lib/auth"
import { encryptApiKey } from "@/lib/encryption"
import prisma from "@/lib/db"

export async function GET(request: Request) {
  try {
    const user = await getUserFromRequest(request)
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    return NextResponse.json({ hasApiKey: !!user.aiApiKey })
  } catch (error) {
    console.error("API key check error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const user = await getUserFromRequest(request)
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

    const { apiKey } = await request.json()
    if (!apiKey || typeof apiKey !== "string") {
      return NextResponse.json({ error: "API key required" }, { status: 400 })
    }

    // Basic validation
    if (!apiKey.startsWith("sk-")) {
      return NextResponse.json({ error: "Invalid OpenAI API key format" }, { status: 400 })
    }

    const encrypted = encryptApiKey(apiKey)
    await prisma.user.update({
      where: { id: user.id },
      data: { aiApiKey: encrypted },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("API key save error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
