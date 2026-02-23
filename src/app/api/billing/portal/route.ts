import { NextResponse } from "next/server"
import { getUserFromRequest } from "@/lib/auth"

export async function POST(request: Request) {
  try {
    const user = await getUserFromRequest(request)
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    if (!user.stripeCustomerId) {
      return NextResponse.json({ error: "No billing account found" }, { status: 400 })
    }

    const stripeKey = process.env.STRIPE_SECRET_KEY
    if (!stripeKey) return NextResponse.json({ error: "Billing not configured" }, { status: 503 })

    const Stripe = (await import("stripe")).default
    const stripe = new Stripe(stripeKey, { apiVersion: "2025-01-27.acacia" as any })

    const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"
    const session = await stripe.billingPortal.sessions.create({
      customer: user.stripeCustomerId,
      return_url: `${appUrl}/dashboard/settings`,
    })

    return NextResponse.json({ url: session.url })
  } catch (error) {
    console.error("Portal error:", error)
    return NextResponse.json({ error: "Failed to create portal session" }, { status: 500 })
  }
}
