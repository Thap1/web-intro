import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { contactSchema } from "@/schemas/contact"

export async function GET() {
  try {
    const contact = await prisma.contact.findFirst()
    return NextResponse.json(contact)
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch contact" }, { status: 500 })
  }
}

export async function PUT(request: Request) {
  try {
    const session = await auth()
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const body = await request.json()
    const validatedData = contactSchema.parse(body)

    const existing = await prisma.contact.findFirst()

    let contact
    if (existing) {
      contact = await prisma.contact.update({
        where: { id: existing.id },
        data: {
          ...validatedData,
          linkedin: validatedData.linkedin || null,
          github: validatedData.github || null,
          twitter: validatedData.twitter || null,
        },
      })
    } else {
      contact = await prisma.contact.create({
        data: {
          ...validatedData,
          linkedin: validatedData.linkedin || null,
          github: validatedData.github || null,
          twitter: validatedData.twitter || null,
        },
      })
    }

    return NextResponse.json(contact)
  } catch (error) {
    console.error("Error updating contact:", error)
    return NextResponse.json({ error: "Failed to update contact" }, { status: 500 })
  }
}
