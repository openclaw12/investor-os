import { PrismaClient } from "@prisma/client"
import { generatePropertyData, generatePriceHistory, generateTaxHistory, generateComparables, marketData } from "../src/lib/seed-data"
import bcrypt from "bcryptjs"

const prisma = new PrismaClient()

async function main() {
  console.log("🌱 Starting database seed...")

  // Clear existing data
  console.log("  Clearing existing data...")
  await prisma.aIMessage.deleteMany()
  await prisma.aIConversation.deleteMany()
  await prisma.comparable.deleteMany()
  await prisma.openHouse.deleteMany()
  await prisma.taxHistory.deleteMany()
  await prisma.priceHistory.deleteMany()
  await prisma.recentlyViewed.deleteMany()
  await prisma.favorite.deleteMany()
  await prisma.savedSearch.deleteMany()
  await prisma.alert.deleteMany()
  await prisma.invoice.deleteMany()
  await prisma.session.deleteMany()
  await prisma.property.deleteMany()
  await prisma.user.deleteMany()
  await prisma.market.deleteMany()

  // Seed markets
  console.log("  Seeding markets...")
  for (const m of marketData) {
    await prisma.market.create({ data: m })
  }
  console.log(`  ✅ Created ${marketData.length} markets`)

  // Seed demo users
  console.log("  Seeding users...")
  const passwordHash = await bcrypt.hash("password123", 12)

  const admin = await prisma.user.create({
    data: {
      email: "admin@investoros.com",
      passwordHash,
      firstName: "Admin",
      lastName: "User",
      role: "ADMIN",
      subscriptionTier: "ENTERPRISE",
      subscriptionStatus: "ACTIVE",
      aiTokensLimit: 999999,
      emailVerified: true,
    },
  })

  const demoUser = await prisma.user.create({
    data: {
      email: "demo@investoros.com",
      passwordHash,
      firstName: "John",
      lastName: "Doe",
      company: "Doe Capital LLC",
      phone: "(555) 123-4567",
      role: "BUYER",
      subscriptionTier: "PRO",
      subscriptionStatus: "ACTIVE",
      aiTokensLimit: 3000,
      emailVerified: true,
    },
  })

  const agent = await prisma.user.create({
    data: {
      email: "agent@investoros.com",
      passwordHash,
      firstName: "Sarah",
      lastName: "Johnson",
      company: "Johnson Realty Group",
      phone: "(555) 987-6543",
      role: "AGENT",
      subscriptionTier: "AGENT_TIER",
      subscriptionStatus: "ACTIVE",
      aiTokensLimit: 3000,
      emailVerified: true,
    },
  })

  console.log("  ✅ Created 3 users (admin, demo, agent)")

  // Seed properties
  console.log("  Seeding 1200 properties...")
  const BATCH_SIZE = 50
  const TOTAL_PROPERTIES = 1200
  const propertyIds: string[] = []

  for (let batch = 0; batch < TOTAL_PROPERTIES / BATCH_SIZE; batch++) {
    const properties = []
    for (let i = 0; i < BATCH_SIZE; i++) {
      const index = batch * BATCH_SIZE + i
      const data = generatePropertyData(index)
      // Assign some properties to the agent
      if (Math.random() > 0.85) {
        (data as any).agentId = agent.id
      }
      properties.push(data)
    }

    const created = await prisma.property.createManyAndReturn({
      data: properties,
    })

    propertyIds.push(...created.map(p => p.id))

    if ((batch + 1) % 5 === 0) {
      console.log(`    ${(batch + 1) * BATCH_SIZE} / ${TOTAL_PROPERTIES} properties created`)
    }
  }

  console.log(`  ✅ Created ${propertyIds.length} properties`)

  // Seed price history, tax history, and comparables for first 200 properties
  console.log("  Seeding property history data (first 200 properties)...")
  const historyProps = propertyIds.slice(0, 200)

  for (let i = 0; i < historyProps.length; i++) {
    const propId = historyProps[i]
    // Get property price
    const prop = await prisma.property.findUnique({ where: { id: propId }, select: { price: true, sqft: true } })
    if (!prop) continue

    // Price history
    const priceHist = generatePriceHistory(propId, prop.price)
    if (priceHist.length > 0) {
      await prisma.priceHistory.createMany({ data: priceHist })
    }

    // Tax history
    const taxHist = generateTaxHistory(propId, prop.price)
    if (taxHist.length > 0) {
      await prisma.taxHistory.createMany({ data: taxHist })
    }

    // Comparables
    const comps = generateComparables(propId, prop.price, prop.sqft)
    if (comps.length > 0) {
      await prisma.comparable.createMany({ data: comps })
    }
  }

  console.log("  ✅ Seeded history data for 200 properties")

  // Seed some favorites and saved searches for demo user
  console.log("  Seeding user data for demo user...")
  const favProps = propertyIds.slice(0, 8)
  for (const propId of favProps) {
    await prisma.favorite.create({
      data: {
        userId: demoUser.id,
        propertyId: propId,
        folder: Math.random() > 0.5 ? "Hot Deals" : "Analyzing",
      },
    })
  }

  await prisma.savedSearch.create({
    data: {
      userId: demoUser.id,
      name: "Austin Multi-Family Value-Add",
      filters: {
        states: ["TX"],
        categories: ["MULTIFAMILY"],
        priceMax: 5000000,
        capRateMin: 5,
      },
      alertEnabled: true,
    },
  })

  await prisma.savedSearch.create({
    data: {
      userId: demoUser.id,
      name: "High AI Score Residential",
      filters: {
        categories: ["RESIDENTIAL"],
        aiScoreMin: 80,
        priceMax: 800000,
      },
      alertEnabled: false,
    },
  })

  // Seed some alerts
  await prisma.alert.createMany({
    data: [
      { userId: demoUser.id, type: "new_listing", title: "New listing match", message: "A new property matching your 'Austin Multi-Family' search has been listed.", read: false },
      { userId: demoUser.id, type: "price_drop", title: "Price drop alert", message: "A property in your favorites has reduced its price by 5%.", read: false },
      { userId: demoUser.id, type: "market_update", title: "Austin market update", message: "Rent growth in Austin-Round Rock metro increased to 8.5% YoY.", read: true },
    ],
  })

  console.log("  ✅ Seeded user favorites, searches, and alerts")

  console.log("\n🎉 Seed completed successfully!")
  console.log(`   ${TOTAL_PROPERTIES} properties`)
  console.log(`   ${marketData.length} markets`)
  console.log(`   3 users (admin@investoros.com / demo@investoros.com / agent@investoros.com)`)
  console.log(`   Password for all: password123`)
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
