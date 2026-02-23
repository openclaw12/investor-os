import { NextResponse } from "next/server"
import { getUserFromRequest } from "@/lib/auth"
import prisma from "@/lib/db"

export async function GET(request: Request) {
  try {
    const user = await getUserFromRequest(request)
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

    const searches = await prisma.savedSearch.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: "desc" },
    })

    return NextResponse.json({ searches })
  } catch (error) {
    console.error("Saved searches error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    const user = await getUserFromRequest(request)
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

    const { name, filters, alertEnabled } = await request.json()
    if (!name || !filters) {
      return NextResponse.json({ error: "Name and filters required" }, { status: 400 })
    }

    const search = await prisma.savedSearch.create({
      data: {
        userId: user.id,
        name,
        filters,
        alertEnabled: alertEnabled || false,
      },
    })

    return NextResponse.json({ search })
  } catch (error) {
    console.error("Create search error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}

export async function DELETE(request: Request) {
  try {
    const user = await getUserFromRequest(request)
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 })

    const { id } = await request.json()
    if (!id) return NextResponse.json({ error: "ID required" }, { status: 400 })

    // Ensure search belongs to user
    const search = await prisma.savedSearch.findFirst({ where: { id, userId: user.id } })
    if (!search) return NextResponse.json({ error: "Not found" }, { status: 404 })

    await prisma.savedSearch.delete({ where: { id } })
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Delete search error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
