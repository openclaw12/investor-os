import { NextResponse } from "next/server"
import prisma from "@/lib/db"

export const dynamic = "force-dynamic"

function mapPriceToTier(priceId: string): "PRO" | "AGENT_TIER" | "ENTERPRISE" | "FREE" {
  if (priceId === process.env.STRIPE_PRICE_PRO) return "PRO"
  if (priceId === process.env.STRIPE_PRICE_AGENT) return "AGENT_TIER"
  if (priceId === process.env.STRIPE_PRICE_ENTERPRISE) return "ENTERPRISE"
  return "FREE"
}

function mapStripeStatus(status: string): "ACTIVE" | "PAST_DUE" | "CANCELED" | "TRIALING" | "INCOMPLETE" {
  switch (status) {
    case "active": return "ACTIVE"
    case "past_due": return "PAST_DUE"
    case "canceled": return "CANCELED"
    case "trialing": return "TRIALING"
    case "incomplete": return "INCOMPLETE"
    default: return "ACTIVE"
  }
}

export async function POST(request: Request) {
  try {
    const stripeKey = process.env.STRIPE_SECRET_KEY
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET
    if (!stripeKey || !webhookSecret) {
      return NextResponse.json({ error: "Billing not configured" }, { status: 503 })
    }

    const Stripe = (await import("stripe")).default
    const stripe = new Stripe(stripeKey, { apiVersion: "2025-01-27.acacia" as any })

    const body = await request.text()
    const sig = request.headers.get("stripe-signature")
    if (!sig) return NextResponse.json({ error: "No signature" }, { status: 400 })

    let event
    try {
      event = stripe.webhooks.constructEvent(body, sig, webhookSecret)
    } catch {
      return NextResponse.json({ error: "Invalid signature" }, { status: 400 })
    }

    switch (event.type) {
      case "checkout.session.completed": {
        const session = event.data.object as any
        const userId = session.metadata?.userId
        const subscriptionId = session.subscription as string
        if (userId && subscriptionId) {
          const sub = await stripe.subscriptions.retrieve(subscriptionId)
          const priceId = sub.items.data[0]?.price?.id || ""
          const tier = mapPriceToTier(priceId)
          const aiLimit = tier === "ENTERPRISE" ? 999999 : tier === "PRO" || tier === "AGENT_TIER" ? 3000 : 1000
          await prisma.user.update({
            where: { id: userId },
            data: {
              stripeSubscriptionId: subscriptionId,
              subscriptionTier: tier,
              subscriptionStatus: "ACTIVE",
              aiTokensLimit: aiLimit,
            },
          })
        }
        break
      }

      case "customer.subscription.updated": {
        const sub = event.data.object as any
        const user = await prisma.user.findUnique({ where: { stripeSubscriptionId: sub.id } })
        if (user) {
          const priceId = sub.items?.data?.[0]?.price?.id || ""
          const tier = mapPriceToTier(priceId)
          await prisma.user.update({
            where: { id: user.id },
            data: {
              subscriptionTier: tier,
              subscriptionStatus: mapStripeStatus(sub.status),
            },
          })
        }
        break
      }

      case "customer.subscription.deleted": {
        const sub = event.data.object as any
        const user = await prisma.user.findUnique({ where: { stripeSubscriptionId: sub.id } })
        if (user) {
          await prisma.user.update({
            where: { id: user.id },
            data: {
              subscriptionTier: "FREE",
              subscriptionStatus: "CANCELED",
              stripeSubscriptionId: null,
              aiTokensLimit: 1000,
            },
          })
        }
        break
      }

      case "invoice.paid": {
        const invoice = event.data.object as any
        const customerId = invoice.customer as string
        const user = await prisma.user.findUnique({ where: { stripeCustomerId: customerId } })
        if (user) {
          await prisma.invoice.create({
            data: {
              userId: user.id,
              stripeInvoiceId: invoice.id,
              amount: invoice.amount_paid / 100,
              currency: invoice.currency,
              status: "paid",
              pdfUrl: invoice.invoice_pdf,
            },
          })
        }
        break
      }

      case "invoice.payment_failed": {
        const invoice = event.data.object as any
        const customerId = invoice.customer as string
        const user = await prisma.user.findUnique({ where: { stripeCustomerId: customerId } })
        if (user) {
          await prisma.user.update({
            where: { id: user.id },
            data: { subscriptionStatus: "PAST_DUE" },
          })
        }
        break
      }
    }

    return NextResponse.json({ received: true })
  } catch (error) {
    console.error("Webhook error:", error)
    return NextResponse.json({ error: "Webhook handler failed" }, { status: 500 })
  }
}
