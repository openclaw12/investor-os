import { NextResponse } from "next/server"
import prisma from "@/lib/db"
import { Prisma } from "@prisma/client"

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)

    // Pagination
    const page = Math.max(1, parseInt(searchParams.get("page") || "1"))
    const limit = Math.min(100, Math.max(1, parseInt(searchParams.get("limit") || "20")))
    const skip = (page - 1) * limit

    // Build where clause
    const where: Prisma.PropertyWhereInput = {}

    // Category filter
    const category = searchParams.get("category")
    if (category) where.category = category as any

    // Property type
    const propertyType = searchParams.get("propertyType")
    if (propertyType) where.propertyType = propertyType as any

    // Listing status
    const listingStatus = searchParams.get("listingStatus")
    if (listingStatus) where.listingStatus = listingStatus as any

    // Price range
    const priceMin = searchParams.get("priceMin")
    const priceMax = searchParams.get("priceMax")
    if (priceMin || priceMax) {
      where.price = {}
      if (priceMin) where.price.gte = parseFloat(priceMin)
      if (priceMax) where.price.lte = parseFloat(priceMax)
    }

    // Cap rate
    const capRateMin = searchParams.get("capRateMin")
    if (capRateMin) where.capRate = { gte: parseFloat(capRateMin) }

    // Sqft range
    const sqftMin = searchParams.get("sqftMin")
    const sqftMax = searchParams.get("sqftMax")
    if (sqftMin || sqftMax) {
      where.sqft = {}
      if (sqftMin) where.sqft.gte = parseFloat(sqftMin)
      if (sqftMax) where.sqft.lte = parseFloat(sqftMax)
    }

    // Location
    const city = searchParams.get("city")
    if (city) where.city = { equals: city, mode: "insensitive" }

    const state = searchParams.get("state")
    if (state) where.state = state.toUpperCase()

    // States (comma-separated)
    const states = searchParams.get("states")
    if (states) where.state = { in: states.split(",").map((s) => s.trim().toUpperCase()) }

    // Text search
    const search = searchParams.get("search")
    if (search) {
      where.OR = [
        { name: { contains: search, mode: "insensitive" } },
        { address: { contains: search, mode: "insensitive" } },
        { city: { contains: search, mode: "insensitive" } },
        { county: { contains: search, mode: "insensitive" } },
        { mlsNumber: { contains: search, mode: "insensitive" } },
      ]
    }

    // AI Score
    const aiScoreMin = searchParams.get("aiScoreMin")
    if (aiScoreMin) where.aiScore = { gte: parseInt(aiScoreMin) }

    // Risk Score
    const riskScoreMax = searchParams.get("riskScoreMax")
    if (riskScoreMax) where.riskScore = { lte: parseInt(riskScoreMax) }

    // Boolean flags
    const opportunityZone = searchParams.get("opportunityZone")
    if (opportunityZone === "true") where.opportunityZone = true

    const offMarket = searchParams.get("offMarket")
    if (offMarket === "true") where.offMarket = true

    // Sorting
    const sortBy = searchParams.get("sortBy") || "createdAt"
    const sortDir = searchParams.get("sortDir") || "desc"
    const validSortFields = ["price", "capRate", "aiScore", "createdAt", "daysOnMarket", "sqft", "riskScore"]
    const orderField = validSortFields.includes(sortBy) ? sortBy : "createdAt"
    const orderBy = { [orderField]: sortDir === "asc" ? "asc" : "desc" } as any

    const [properties, total] = await Promise.all([
      prisma.property.findMany({ where, skip, take: limit, orderBy }),
      prisma.property.count({ where }),
    ])

    return NextResponse.json({
      properties,
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    })
  } catch (error) {
    console.error("Properties error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
