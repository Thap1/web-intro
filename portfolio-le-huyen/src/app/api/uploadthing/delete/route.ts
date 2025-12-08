import { NextResponse } from "next/server"
import { UTApi } from "uploadthing/server"
import { auth } from "@/lib/auth"

const utapi = new UTApi()

export async function POST(request: Request) {
  const session = await auth()
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const { url } = await request.json()

    if (!url) {
      return NextResponse.json({ error: "URL required" }, { status: 400 })
    }

    // Extract file key from UploadThing URL
    const fileKey = url.split("/").pop()

    if (fileKey) {
      await utapi.deleteFiles(fileKey)
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("Delete image error:", error)
    return NextResponse.json({ error: "Failed to delete" }, { status: 500 })
  }
}
