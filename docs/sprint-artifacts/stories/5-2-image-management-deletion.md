# Story 5.2: Image Management & Deletion

**Status:** ready-for-dev
**Epic:** 5 - Media & Quality Features
**Story Key:** 5-2-image-management-deletion
**Created:** 2025-12-08

---

## Story

As an **admin**,
I want to **remove uploaded images**,
so that **I can update or replace visual content**.

---

## Acceptance Criteria

### AC1: Remove Image from Form
**Given** an image is displayed in a form
**When** I click the remove/delete button
**Then**:
- [ ] Image preview removed from form
- [ ] Form field cleared
- [ ] Can upload new image

### AC2: Delete Image from Storage
**Given** I remove an image
**When** the action completes
**Then**:
- [ ] Image deleted from UploadThing storage
- [ ] Storage space freed
- [ ] No orphaned files

### AC3: Replace Image
**Given** a content item has an image
**When** I upload a new image
**Then**:
- [ ] Old image deleted from storage
- [ ] New image URL saved
- [ ] No duplicate storage

### AC4: Delete with Content
**Given** I delete a project with an image
**When** the project is deleted
**Then**:
- [ ] Associated image also deleted from storage
- [ ] No orphaned images remain

---

## Tasks / Subtasks

- [ ] **Task 1: Create Delete Image API**
  - [ ] 1.1 Create `src/app/api/uploadthing/delete/route.ts`
  - [ ] 1.2 Use UTApi to delete files
  - [ ] 1.3 Add authentication check

- [ ] **Task 2: Update ImageUpload Component**
  - [ ] 2.1 Call delete API when removing image
  - [ ] 2.2 Handle delete errors
  - [ ] 2.3 Show loading state during delete

- [ ] **Task 3: Handle Image Replacement**
  - [ ] 3.1 Delete old image when new one uploaded
  - [ ] 3.2 Update component to track old URL

- [ ] **Task 4: Cleanup on Content Delete**
  - [ ] 4.1 Add cleanup logic to project delete API
  - [ ] 4.2 Delete associated image when project deleted

- [ ] **Task 5: Testing**
  - [ ] 5.1 Test remove image
  - [ ] 5.2 Test replace image
  - [ ] 5.3 Test delete content with image

---

## Dev Notes

### Implementation Code

**Delete Image API - `src/app/api/uploadthing/delete/route.ts`:**
```typescript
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
```

**Updated ImageUpload Component:**
```typescript
"use client"

import { useState } from "react"
import Image from "next/image"
import { X, Loader2 } from "lucide-react"
import { UploadDropzone } from "@/lib/uploadthing"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"

interface ImageUploadProps {
  value?: string
  onChange: (url: string | undefined) => void
  endpoint: "profileImage" | "projectImage"
}

async function deleteImage(url: string) {
  const res = await fetch("/api/uploadthing/delete", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ url }),
  })
  if (!res.ok) throw new Error("Failed to delete")
}

export function ImageUpload({ value, onChange, endpoint }: ImageUploadProps) {
  const [isDeleting, setIsDeleting] = useState(false)
  const [previousUrl, setPreviousUrl] = useState<string>()

  async function handleRemove() {
    if (!value) return

    setIsDeleting(true)
    try {
      await deleteImage(value)
      onChange(undefined)
      toast.success("Image removed")
    } catch {
      toast.error("Failed to remove image")
    } finally {
      setIsDeleting(false)
    }
  }

  async function handleUploadComplete(url: string) {
    // Delete old image if replacing
    if (previousUrl) {
      try {
        await deleteImage(previousUrl)
      } catch {
        console.error("Failed to delete old image")
      }
    }

    onChange(url)
    setPreviousUrl(url)
    toast.success("Image uploaded")
  }

  if (value) {
    return (
      <div className="relative">
        <div className="relative aspect-video w-full overflow-hidden rounded-lg border">
          <Image src={value} alt="Uploaded" fill className="object-cover" />
        </div>
        <Button
          type="button"
          variant="destructive"
          size="icon"
          className="absolute -top-2 -right-2"
          onClick={handleRemove}
          disabled={isDeleting}
        >
          {isDeleting ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <X className="h-4 w-4" />
          )}
        </Button>
      </div>
    )
  }

  return (
    <UploadDropzone
      endpoint={endpoint}
      onClientUploadComplete={(res) => {
        if (res?.[0]?.url) handleUploadComplete(res[0].url)
      }}
      onUploadError={(error) => toast.error(error.message)}
    />
  )
}
```

**Cleanup on Project Delete:**
```typescript
// In src/app/api/admin/projects/[id]/route.ts
export async function DELETE(
  _request: Request,
  { params }: { params: { id: string } }
) {
  const session = await auth()
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    // Get project to check for image
    const project = await prisma.project.findUnique({
      where: { id: params.id },
      select: { imageUrl: true },
    })

    // Delete image from storage if exists
    if (project?.imageUrl) {
      const fileKey = project.imageUrl.split("/").pop()
      if (fileKey) {
        const utapi = new UTApi()
        await utapi.deleteFiles(fileKey)
      }
    }

    // Delete project
    await prisma.project.delete({ where: { id: params.id } })

    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete" }, { status: 500 })
  }
}
```

---

## References
- [Source: docs/prd.md#FR23]
- [UploadThing Delete API](https://docs.uploadthing.com/api-reference/ut-api)

---

## Change Log
| Date | Change | Author |
|------|--------|--------|
| 2025-12-08 | Story created | Claude Opus 4.5 |
