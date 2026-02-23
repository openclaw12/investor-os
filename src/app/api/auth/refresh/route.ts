import { NextResponse } from "next/server"
import prisma from "@/lib/db"
import { verifyRefreshToken, generateTokens, createSession } from "@/lib/auth"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { refreshToken } = body

    if (!refreshToken) {
      return NextResponse.json({ error: "Refresh token required" }, { status: 400 })
    }

    const payload = verifyRefreshToken(refreshToken)
    if (!payload) {
      return NextResponse.json({ error: "Invalid refresh token" }, { status: 401 })
    }

    const session = await prisma.session.findUnique({ where: { refreshToken } })
    if (!session) {
      return NextResponse.json({ error: "Session not found" }, { status: 401 })
    }

    // Delete old session
    await prisma.session.delete({ where: { id: session.id } })

    // Generate new tokens
    const tokens = generateTokens(payload.userId)
    const ip = request.headers.get("x-forwarded-for") || undefined
    await createSession(payload.userId, tokens.token, tokens.refreshToken, tokens.expiresAt, ip)

    const response = NextResponse.json({
      token: tokens.token,
      refreshToken: tokens.refreshToken,
    })

    response.cookies.set("session_token", tokens.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 86400,
      path: "/",
    })

    return response
  } catch (error) {
    console.error("Refresh error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
