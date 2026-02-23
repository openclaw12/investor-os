import { NextResponse } from "next/server"
import { invalidateSession } from "@/lib/auth"

export async function POST(request: Request) {
  try {
    let token: string | null = null
    const authHeader = request.headers.get("authorization")
    if (authHeader?.startsWith("Bearer ")) {
      token = authHeader.slice(7)
    }
    if (!token) {
      const cookie = request.headers.get("cookie")
      if (cookie) {
        const match = cookie.match(/session_token=([^;]+)/)
        if (match) token = match[1]
      }
    }

    if (token) {
      await invalidateSession(token)
    }

    const response = NextResponse.json({ success: true })
    response.cookies.set("session_token", "", { httpOnly: true, maxAge: 0, path: "/" })
    return response
  } catch (error) {
    console.error("Logout error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
