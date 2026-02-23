import bcrypt from "bcryptjs"
import jwt from "jsonwebtoken"
import prisma from "./db"

const JWT_SECRET = process.env.JWT_SECRET || "fallback-secret-do-not-use-in-production"
const REFRESH_SECRET = JWT_SECRET + "-refresh"

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12)
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash)
}

export function generateTokens(userId: string) {
  const token = jwt.sign({ userId, type: "access" }, JWT_SECRET, { expiresIn: "24h" })
  const refreshToken = jwt.sign({ userId, type: "refresh" }, REFRESH_SECRET, { expiresIn: "7d" })
  const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000)
  return { token, refreshToken, expiresAt }
}

export function verifyToken(token: string): { userId: string } | null {
  try {
    const payload = jwt.verify(token, JWT_SECRET) as { userId: string; type: string }
    if (payload.type !== "access") return null
    return { userId: payload.userId }
  } catch {
    return null
  }
}

export function verifyRefreshToken(refreshToken: string): { userId: string } | null {
  try {
    const payload = jwt.verify(refreshToken, REFRESH_SECRET) as { userId: string; type: string }
    if (payload.type !== "refresh") return null
    return { userId: payload.userId }
  } catch {
    return null
  }
}

export async function createSession(
  userId: string,
  token: string,
  refreshToken: string,
  expiresAt: Date,
  ipAddress?: string,
  userAgent?: string
) {
  return prisma.session.create({
    data: { userId, token, refreshToken, expiresAt, ipAddress, userAgent },
  })
}

export async function invalidateSession(token: string) {
  try {
    await prisma.session.delete({ where: { token } })
  } catch {
    // Session may not exist
  }
}

export async function invalidateAllSessions(userId: string) {
  await prisma.session.deleteMany({ where: { userId } })
}

export async function getSessionByToken(token: string) {
  return prisma.session.findUnique({
    where: { token },
    include: { user: true },
  })
}

export async function getUserFromRequest(request: Request) {
  try {
    // Try Authorization header first
    const authHeader = request.headers.get("authorization")
    let token: string | null = null

    if (authHeader?.startsWith("Bearer ")) {
      token = authHeader.slice(7)
    }

    // Try cookie
    if (!token) {
      const cookie = request.headers.get("cookie")
      if (cookie) {
        const match = cookie.match(/session_token=([^;]+)/)
        if (match) token = match[1]
      }
    }

    if (!token) return null

    const payload = verifyToken(token)
    if (!payload) return null

    const session = await getSessionByToken(token)
    if (!session || session.expiresAt < new Date()) return null

    return session.user
  } catch {
    return null
  }
}
