# Story 5.1: Image Upload Component

**Status:** ready-for-dev
**Epic:** 5 - Media & Quality Features
**Story Key:** 5-1-image-upload-component
**Created:** 2025-12-08

---

## Story

As an **admin**,
I want to **upload images for my profile and projects**,
so that **my portfolio has visual content**.

---

## Acceptance Criteria

### AC1: Upload Component
**Given** I am editing a content section with image support
**When** I see the image upload area
**Then**:
- [ ] Drag-and-drop zone visible
- [ ] Click to browse files option
- [ ] Accepted formats shown (JPG, PNG, WebP)
- [ ] Max file size indicated (5MB)

### AC2: Upload Process
**Given** I select/drop an image file
**When** the upload starts
**Then**:
- [ ] Progress indicator shown
- [ ] Upload can be cancelled
- [ ] Success shows preview thumbnail
- [ ] Error shows clear message

### AC3: Image Preview
**Given** an image is uploaded
**When** I view the form
**Then**:
- [ ] Thumbnail preview displayed
- [ ] Image dimensions shown
- [ ] File size shown
- [ ] Remove button available

### AC4: Profile Photo Upload
**Given** I am in the About section
**When** I upload a profile photo
**Then**:
- [ ] Image saved to cloud storage
- [ ] URL stored in database
- [ ] Displays on public portfolio

### AC5: Project Image Upload
**Given** I am editing a project
**When** I upload a project image
**Then**:
- [ ] Image saved to cloud storage
- [ ] URL stored in Project.imageUrl
- [ ] Displays in project card

---

## Tasks / Subtasks

- [ ] **Task 1: Set Up UploadThing**
  - [ ] 1.1 Install `uploadthing` and `@uploadthing/react`
  - [ ] 1.2 Create UploadThing account and get API keys
  - [ ] 1.3 Add UPLOADTHING_SECRET and UPLOADTHING_APP_ID to .env

- [ ] **Task 2: Create Upload API Route**
  - [ ] 2.1 Create `src/app/api/uploadthing/core.ts`
  - [ ] 2.2 Create `src/app/api/uploadthing/route.ts`
  - [ ] 2.3 Define file routes (profileImage, projectImage)

- [ ] **Task 3: Create Upload Component**
  - [ ] 3.1 Create `src/components/admin/ImageUpload.tsx`
  - [ ] 3.2 Add drag-and-drop zone
  - [ ] 3.3 Add progress indicator
  - [ ] 3.4 Add preview thumbnail
  - [ ] 3.5 Add remove button

- [ ] **Task 4: Integrate with Forms**
  - [ ] 4.1 Add ImageUpload to AboutForm (profile photo)
  - [ ] 4.2 Add ImageUpload to ProjectForm (project image)

- [ ] **Task 5: Update Database Schema**
  - [ ] 5.1 Add profileImageUrl to About model (if needed)
  - [ ] 5.2 Run migration

- [ ] **Task 6: Testing**
  - [ ] 6.1 Test upload success
  - [ ] 6.2 Test upload failure
  - [ ] 6.3 Test file type validation
  - [ ] 6.4 Test file size validation

---

## Dev Notes

### Technical Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| UploadThing | Latest | File upload service |
| @uploadthing/react | Latest | React components |

### Why UploadThing?

From Architecture Document:
- Next.js optimized
- Generous free tier (2GB)
- Simple integration
- Automatic file hosting

### Exact Implementation Code

**Step 1: Install Dependencies**
```bash
cd portfolio-le-huyen
npm install uploadthing @uploadthing/react
```

**Step 2: Create UploadThing Core**

`src/app/api/uploadthing/core.ts`:
```typescript
import { createUploadthing, type FileRouter } from "uploadthing/next"
import { auth } from "@/lib/auth"

const f = createUploadthing()

export const ourFileRouter = {
  profileImage: f({ image: { maxFileSize: "4MB", maxFileCount: 1 } })
    .middleware(async () => {
      const session = await auth()
      if (!session?.user) throw new Error("Unauthorized")
      return { userId: session.user.id }
    })
    .onUploadComplete(async ({ metadata, file }) => {
      console.log("Profile image uploaded by:", metadata.userId)
      return { url: file.url }
    }),

  projectImage: f({ image: { maxFileSize: "4MB", maxFileCount: 1 } })
    .middleware(async () => {
      const session = await auth()
      if (!session?.user) throw new Error("Unauthorized")
      return { userId: session.user.id }
    })
    .onUploadComplete(async ({ metadata, file }) => {
      console.log("Project image uploaded by:", metadata.userId)
      return { url: file.url }
    }),
} satisfies FileRouter

export type OurFileRouter = typeof ourFileRouter
```

**Step 3: Create API Route**

`src/app/api/uploadthing/route.ts`:
```typescript
import { createRouteHandler } from "uploadthing/next"
import { ourFileRouter } from "./core"

export const { GET, POST } = createRouteHandler({
  router: ourFileRouter,
})
```

**Step 4: Create UploadThing Utils**

`src/lib/uploadthing.ts`:
```typescript
import {
  generateUploadButton,
  generateUploadDropzone,
} from "@uploadthing/react"
import type { OurFileRouter } from "@/app/api/uploadthing/core"

export const UploadButton = generateUploadButton<OurFileRouter>()
export const UploadDropzone = generateUploadDropzone<OurFileRouter>()
```

**Step 5: Create ImageUpload Component**

`src/components/admin/ImageUpload.tsx`:
```typescript
"use client"

import { useState } from "react"
import Image from "next/image"
import { X, Upload, Loader2 } from "lucide-react"
import { UploadDropzone } from "@/lib/uploadthing"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"

interface ImageUploadProps {
  value?: string
  onChange: (url: string | undefined) => void
  endpoint: "profileImage" | "projectImage"
  className?: string
}

export function ImageUpload({
  value,
  onChange,
  endpoint,
  className,
}: ImageUploadProps) {
  const [isUploading, setIsUploading] = useState(false)

  if (value) {
    return (
      <div className={`relative ${className}`}>
        <div className="relative aspect-video w-full overflow-hidden rounded-lg border">
          <Image
            src={value}
            alt="Uploaded image"
            fill
            className="object-cover"
          />
        </div>
        <Button
          type="button"
          variant="destructive"
          size="icon"
          className="absolute -top-2 -right-2"
          onClick={() => onChange(undefined)}
        >
          <X className="h-4 w-4" />
        </Button>
      </div>
    )
  }

  return (
    <UploadDropzone
      endpoint={endpoint}
      onUploadBegin={() => setIsUploading(true)}
      onClientUploadComplete={(res) => {
        setIsUploading(false)
        if (res?.[0]?.url) {
          onChange(res[0].url)
          toast.success("Image uploaded successfully")
        }
      }}
      onUploadError={(error) => {
        setIsUploading(false)
        toast.error(`Upload failed: ${error.message}`)
      }}
      className={className}
      appearance={{
        container: "border-dashed border-2 rounded-lg p-8",
        uploadIcon: "text-muted-foreground",
        label: "text-muted-foreground",
        allowedContent: "text-xs text-muted-foreground",
      }}
    />
  )
}
```

**Step 6: Usage in ProjectForm**

```typescript
// In ProjectForm.tsx
import { ImageUpload } from "./ImageUpload"

// Inside form
<div className="space-y-2">
  <Label>Project Image</Label>
  <ImageUpload
    value={watch("imageUrl")}
    onChange={(url) => setValue("imageUrl", url || "")}
    endpoint="projectImage"
  />
</div>
```

### Environment Variables

Add to `.env.local`:
```
UPLOADTHING_SECRET=sk_live_...
UPLOADTHING_APP_ID=...
```

Update `.env.example`:
```
# UploadThing
UPLOADTHING_SECRET=your-secret-here
UPLOADTHING_APP_ID=your-app-id-here
```

### File Restrictions

| Type | Max Size | Formats |
|------|----------|---------|
| Profile Image | 4MB | JPG, PNG, WebP |
| Project Image | 4MB | JPG, PNG, WebP |

### Database Updates

Add to About model if needed:
```prisma
model About {
  id              String   @id @default(cuid())
  content         String   @db.Text
  profileImageUrl String?  // NEW
  updatedAt       DateTime @updatedAt
}
```

---

## References
- [Source: docs/architecture.md#Infrastructure & Deployment]
- [Source: docs/prd.md#FR21-FR24]
- [UploadThing Docs](https://docs.uploadthing.com)

---

## Change Log
| Date | Change | Author |
|------|--------|--------|
| 2025-12-08 | Story created | Claude Opus 4.5 |
