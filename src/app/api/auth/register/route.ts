import { NextResponse } from "next/server"
import { z } from "zod"
import prisma from "@/lib/db"
import { hashPassword, generateTokens, createSession } from "@/lib/auth"
import { rateLimit } from "@/lib/rate-limit"

const registerSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
  firstName: z.string().min(1).max(100),
  lastName: z.string().min(1).max(100),
  phone: z.string().optional(),
  company: z.string().optional(),
})

export async function POST(request: Request) {
  try {
    const ip = request.headers.get("x-forwarded-for") || "unknown"
    const rl = rateLimit(`register:${ip}`, 5, 60 * 60 * 1000) // 5 per hour
    if (!rl.success) {
      return NextResponse.json({ error: "Too many registration attempts" }, { status: 429 })
    }

    const body = await request.json()
    const data = registerSchema.parse(body)

    const existing = await prisma.user.findUnique({ where: { email: data.email } })
    if (existing) {
      return NextResponse.json({ error: "Email already registered" }, { status: 409 })
    }

    const passwordHash = await hashPassword(data.password)
    const user = await prisma.user.create({
      data: {
        email: data.email,
        passwordHash,
        firstName: data.firstName,
        lastName: data.lastName,
        phone: data.phone,
        company: data.company,
      },
    })

    const { token, refreshToken, expiresAt } = generateTokens(user.id)
    await createSession(user.id, token, refreshToken, expiresAt, ip, request.headers.get("user-agent") || undefined)

    const response = NextResponse.json({
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
        subscriptionTier: user.subscriptionTier,
      },
      token,
      refreshToken,
    })

    response.cookies.set("session_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 86400,
      path: "/",
    })

    return response
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: "Validation failed", details: error.issues }, { status: 400 })
    }
    console.error("Register error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
