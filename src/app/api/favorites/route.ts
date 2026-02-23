import { NextResponse } from "next/server"
import { getUserFromRequest } from "@/lib/auth"
import prisma from "@/lib/db"

export async function GET(request: Request) {
  try {
    const user = await getUserFromRequest(request)
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

    const { searchParams } = new URL(request.url)
    const page = Math.max(1, parseInt(searchParams.get("page") || "1"))
    const limit = Math.min(50, parseInt(searchParams.get("limit") || "20"))
    const folder = searchParams.get("folder")

    const where: any = { userId: user.id }
    if (folder && folder !== "all") where.folder = folder

    const [favorites, total] = await Promise.all([
      prisma.favorite.findMany({
        where,
        include: { property: true },
        skip: (page - 1) * limit,
        take: limit,
        orderBy: { createdAt: "desc" },
      }),
      prisma.favorite.count({ where }),
    ])

    // Get unique folders
    const folders = await prisma.favorite.findMany({
      where: { userId: user.id },
      select: { folder: true },
      distinct: ["folder"],
    })

    return NextResponse.json({
      favorites,
      total,
      page,
      limit,
      folders: folders.map((f) => f.folder),
    })
  } catch (error) {
    console.error("Favorites error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const user = await getUserFromRequest(request)
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

    const { propertyId, folder, notes } = await request.json()
    if (!propertyId) return NextResponse.json({ error: "Property ID required" }, { status: 400 })

    const favorite = await prisma.favorite.upsert({
      where: { userId_propertyId: { userId: user.id, propertyId } },
      update: { folder: folder || "default", notes },
      create: { userId: user.id, propertyId, folder: folder || "default", notes },
      include: { property: true },
    })

    return NextResponse.json({ favorite })
  } catch (error) {
    console.error("Add favorite error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function DELETE(request: Request) {
  try {
    const user = await getUserFromRequest(request)
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

    const { propertyId } = await request.json()
    if (!propertyId) return NextResponse.json({ error: "Property ID required" }, { status: 400 })

    await prisma.favorite.delete({
      where: { userId_propertyId: { userId: user.id, propertyId } },
    })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Delete favorite error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
