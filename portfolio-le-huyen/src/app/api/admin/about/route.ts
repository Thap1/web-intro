import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { aboutSchema } from "@/schemas/about"

export async function GET() {
  try {
    const about = await prisma.about.findFirst()
    return NextResponse.json(about)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch about" }, { status: 500 })
  }
}

export async function PUT(request: Request) {
  try {
    const session = await auth()
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const validatedData = aboutSchema.parse(body)

    const existing = await prisma.about.findFirst()

    let about
    if (existing) {
      about = await prisma.about.update({
        where: { id: existing.id },
        data: validatedData,
      })
    } else {
      about = await prisma.about.create({
        data: validatedData,
      })
    }

    return NextResponse.json(about)
  } catch (error) {
    console.error("Error updating about:", error)
    return NextResponse.json({ error: "Failed to update about" }, { status: 500 })
  }
}
