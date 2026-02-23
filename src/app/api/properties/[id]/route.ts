import { NextResponse } from "next/server"
import prisma from "@/lib/db"
import { getUserFromRequest } from "@/lib/auth"

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    const property = await prisma.property.findUnique({
      where: { id },
      include: {
        priceHistory: { orderBy: { date: "desc" } },
        taxHistory: { orderBy: { year: "desc" } },
        openHouses: { orderBy: { startTime: "asc" }, where: { startTime: { gte: new Date() } } },
        comparables: { orderBy: { soldDate: "desc" }, take: 10 },
        agent: { select: { id: true, firstName: true, lastName: true, email: true, phone: true, company: true } },
      },
    })

    if (!property) {
      return NextResponse.json({ error: "Property not found" }, { status: 404 })
    }

    // Track recently viewed if user is authenticated
    const user = await getUserFromRequest(request)
    if (user) {
      await prisma.recentlyViewed.upsert({
        where: { userId_propertyId: { userId: user.id, propertyId: id } },
        update: { viewedAt: new Date() },
        create: { userId: user.id, propertyId: id },
      })
    }

    return NextResponse.json({ property })
  } catch (error) {
    console.error("Property detail error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
