# Story 4.2: About Section Management

**Status:** ready-for-dev
**Epic:** 4 - Content Management System
**Story Key:** 4-2-about-section-management
**Created:** 2025-12-08

---

## Story

As an **admin**,
I want to **edit my About Me content**,
so that **I can update my personal introduction**.

---

## Acceptance Criteria

### AC1: View About Content
**Given** I am on the About management page (`/admin/about`)
**When** I view the page
**Then**:
- [ ] Current About content is displayed in an editable form
- [ ] Last updated timestamp is shown
- [ ] Content is loaded from database

### AC2: Edit About Content
**Given** I am viewing the About section
**When** I edit the content
**Then**:
- [ ] Rich text editor or textarea for content editing
- [ ] Character count shown (if applicable)
- [ ] Changes are tracked (unsaved indicator)

### AC3: Preview Content
**Given** I have edited the content
**When** I click "Preview"
**Then**:
- [ ] Modal/drawer shows how it will look on portfolio
- [ ] Uses same styling as public AboutSection
- [ ] Can close preview and continue editing

### AC4: Save Content
**Given** I have edited the content
**When** I click "Save"
**Then**:
- [ ] Content is persisted to database
- [ ] Success toast: "About section updated successfully"
- [ ] Last updated timestamp refreshes
- [ ] Form resets to clean state

### AC5: Error Handling
**Given** a save operation fails
**When** I check the error feedback
**Then**:
- [ ] Error toast with clear message
- [ ] Content is not lost (stays in form)
- [ ] Retry option available

---

## Tasks / Subtasks

- [ ] **Task 1: Create About Admin Page** (AC: #1, #2)
  - [ ] 1.1 Create `src/app/admin/about/page.tsx`
  - [ ] 1.2 Fetch current About content
  - [ ] 1.3 Display in editable form

- [ ] **Task 2: Create About Form Component** (AC: #2, #4)
  - [ ] 2.1 Create `src/components/admin/AboutForm.tsx`
  - [ ] 2.2 Use React Hook Form + Zod
  - [ ] 2.3 Add textarea for content
  - [ ] 2.4 Add Save button with loading state

- [ ] **Task 3: Create About API Routes** (AC: #1, #4)
  - [ ] 3.1 Create `src/app/api/admin/about/route.ts`
  - [ ] 3.2 Implement GET for fetching
  - [ ] 3.3 Implement PUT for updating
  - [ ] 3.4 Add authentication check

- [ ] **Task 4: Create Zod Schema** (AC: #2)
  - [ ] 4.1 Create `src/schemas/about.ts`
  - [ ] 4.2 Define content validation rules

- [ ] **Task 5: Add Preview Functionality** (AC: #3)
  - [ ] 5.1 Create preview modal/drawer
  - [ ] 5.2 Import AboutSection component
  - [ ] 5.3 Pass current form content

- [ ] **Task 6: Implement TanStack Query** (AC: #1, #4)
  - [ ] 6.1 Create `src/hooks/useAbout.ts`
  - [ ] 6.2 Add useQuery for fetching
  - [ ] 6.3 Add useMutation for updating
  - [ ] 6.4 Implement optimistic updates

- [ ] **Task 7: Testing** (AC: #1-#5)
  - [ ] 7.1 Test form renders with data
  - [ ] 7.2 Test save functionality
  - [ ] 7.3 Test preview modal
  - [ ] 7.4 Test error handling

---

## Dev Notes

### Technical Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| TanStack Query | v5 | Data fetching/mutations |
| React Hook Form | Latest | Form state |
| Zod | Latest | Validation |
| Prisma | 7.x | Database operations |

### Critical Architecture Compliance

**MUST FOLLOW - From Architecture Document:**

1. **File Structure:**
```
src/
├── app/
│   ├── admin/
│   │   └── about/
│   │       └── page.tsx         # About admin page
│   └── api/
│       └── admin/
│           └── about/
│               └── route.ts     # About API
├── components/
│   └── admin/
│       └── AboutForm.tsx        # About form component
├── hooks/
│   └── useAbout.ts              # TanStack Query hook
└── schemas/
    └── about.ts                 # Zod schema
```

2. **API Response Format:**
```json
// GET /api/admin/about
{
  "data": {
    "id": "...",
    "content": "...",
    "updatedAt": "2025-12-08T..."
  }
}

// PUT /api/admin/about
// Body: { "content": "..." }
// Response: { "data": { ... } }
```

### Exact Implementation Code

**Step 1: Create Zod Schema**

`src/schemas/about.ts`:
```typescript
import { z } from "zod"

export const aboutSchema = z.object({
  content: z
    .string()
    .min(10, "Content must be at least 10 characters")
    .max(5000, "Content must be less than 5000 characters"),
})

export type AboutFormData = z.infer<typeof aboutSchema>
```

**Step 2: Create API Routes**

`src/app/api/admin/about/route.ts`:
```typescript
import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { aboutSchema } from "@/schemas/about"

export async function GET() {
  const session = await auth()

  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const about = await prisma.about.findFirst()

    return NextResponse.json({ data: about })
  } catch (error) {
    console.error("Failed to fetch about:", error)
    return NextResponse.json(
      { error: "Failed to fetch about content" },
      { status: 500 }
    )
  }
}

export async function PUT(request: Request) {
  const session = await auth()

  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const body = await request.json()
    const validated = aboutSchema.parse(body)

    const existing = await prisma.about.findFirst()

    let about
    if (existing) {
      about = await prisma.about.update({
        where: { id: existing.id },
        data: { content: validated.content },
      })
    } else {
      about = await prisma.about.create({
        data: { content: validated.content },
      })
    }

    return NextResponse.json({ data: about })
  } catch (error) {
    console.error("Failed to update about:", error)
    return NextResponse.json(
      { error: "Failed to update about content" },
      { status: 500 }
    )
  }
}
```

**Step 3: Create TanStack Query Hook**

`src/hooks/useAbout.ts`:
```typescript
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"

interface About {
  id: string
  content: string
  updatedAt: string
}

async function fetchAbout(): Promise<About | null> {
  const res = await fetch("/api/admin/about")
  if (!res.ok) throw new Error("Failed to fetch")
  const { data } = await res.json()
  return data
}

async function updateAbout(content: string): Promise<About> {
  const res = await fetch("/api/admin/about", {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ content }),
  })
  if (!res.ok) throw new Error("Failed to update")
  const { data } = await res.json()
  return data
}

export function useAbout() {
  return useQuery({
    queryKey: ["about"],
    queryFn: fetchAbout,
  })
}

export function useUpdateAbout() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: updateAbout,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["about"] })
      queryClient.invalidateQueries({ queryKey: ["admin-stats"] })
      toast.success("About section updated successfully")
    },
    onError: () => {
      toast.error("Failed to update about section")
    },
  })
}
```

**Step 4: Create About Form Component**

`src/components/admin/AboutForm.tsx`:
```typescript
"use client"

import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Loader2, Eye } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Skeleton } from "@/components/ui/skeleton"

import { useAbout, useUpdateAbout } from "@/hooks/useAbout"
import { aboutSchema, type AboutFormData } from "@/schemas/about"
import { AboutSection } from "@/components/portfolio/AboutSection"

export function AboutForm() {
  const { data: about, isLoading } = useAbout()
  const updateMutation = useUpdateAbout()
  const [previewOpen, setPreviewOpen] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isDirty },
  } = useForm<AboutFormData>({
    resolver: zodResolver(aboutSchema),
    defaultValues: { content: "" },
  })

  const content = watch("content")

  useEffect(() => {
    if (about) {
      reset({ content: about.content })
    }
  }, [about, reset])

  async function onSubmit(data: AboutFormData) {
    await updateMutation.mutateAsync(data.content)
    reset(data)
  }

  if (isLoading) {
    return (
      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-32" />
        </CardHeader>
        <CardContent>
          <Skeleton className="h-40 w-full" />
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>About Me Content</span>
          {about?.updatedAt && (
            <span className="text-sm font-normal text-muted-foreground">
              Last updated: {new Date(about.updatedAt).toLocaleDateString()}
            </span>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="content">
              Personal Introduction
              {isDirty && (
                <span className="ml-2 text-amber-500">(unsaved changes)</span>
              )}
            </Label>
            <Textarea
              id="content"
              placeholder="Write your personal introduction..."
              rows={10}
              {...register("content")}
              className={errors.content ? "border-red-500" : ""}
            />
            {errors.content && (
              <p className="text-sm text-red-500">{errors.content.message}</p>
            )}
            <p className="text-xs text-muted-foreground">
              {content.length}/5000 characters
            </p>
          </div>

          <div className="flex gap-2">
            <Dialog open={previewOpen} onOpenChange={setPreviewOpen}>
              <DialogTrigger asChild>
                <Button type="button" variant="outline">
                  <Eye className="mr-2 h-4 w-4" />
                  Preview
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle>Preview</DialogTitle>
                </DialogHeader>
                <div className="bg-background rounded-lg p-6">
                  <AboutSection content={content} preview />
                </div>
              </DialogContent>
            </Dialog>

            <Button
              type="submit"
              disabled={updateMutation.isPending || !isDirty}
            >
              {updateMutation.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Saving...
                </>
              ) : (
                "Save Changes"
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
```

**Step 5: Create About Admin Page**

`src/app/admin/about/page.tsx`:
```typescript
import { Metadata } from "next"
import { AboutForm } from "@/components/admin/AboutForm"

export const metadata: Metadata = {
  title: "About | Admin Dashboard",
  description: "Manage your About section",
}

export default function AboutAdminPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">About Section</h1>
        <p className="text-muted-foreground">
          Edit your personal introduction that appears on the portfolio.
        </p>
      </div>

      <AboutForm />
    </div>
  )
}
```

**Step 6: Add Textarea Component (if not exists)**

```bash
npx shadcn add textarea
```

### Database Model Reference

From `prisma/schema.prisma`:
```prisma
model About {
  id        String   @id @default(cuid())
  content   String   @db.Text
  updatedAt DateTime @updatedAt
}
```

### UX Design Context

**From UX Specification:**

**Form Pattern:**
- Labels above inputs
- Character count for long text
- Unsaved changes indicator
- Preview before publish

**Button Hierarchy:**
- Primary: Save Changes
- Secondary: Preview

**Feedback:**
- Success toast (emerald)
- Error toast (red)
- Loading spinner in button

---

### Project Structure Notes

**Expected Structure After This Story:**
```
portfolio-le-huyen/
├── src/
│   ├── app/
│   │   ├── admin/
│   │   │   └── about/
│   │   │       └── page.tsx     # NEW
│   │   └── api/
│   │       └── admin/
│   │           └── about/
│   │               └── route.ts # NEW
│   ├── components/
│   │   └── admin/
│   │       └── AboutForm.tsx    # NEW
│   ├── hooks/
│   │   └── useAbout.ts          # NEW
│   └── schemas/
│       └── about.ts             # NEW
```

---

### References

- [Source: docs/architecture.md#API & Communication Patterns]
- [Source: docs/architecture.md#Frontend Architecture]
- [Source: docs/epics.md#Story 4.2]
- [Source: docs/prd.md#FR14-FR16, FR18-FR19, FR45]

---

## Dev Agent Record

### Context Reference
- Sprint Status: docs/sprint-artifacts/sprint-status.yaml
- Prerequisites: Story 4-1 (Dashboard Layout)

### Agent Model Used
Claude Opus 4.5 (claude-opus-4-5-20251101)

---

## Story Validation Checklist

Pre-development validation:
- [x] Story has clear acceptance criteria
- [x] Technical requirements documented
- [x] API structure defined
- [x] Form validation schema defined
- [x] Preview functionality planned

Post-development validation:
- [ ] All acceptance criteria met
- [ ] All tasks completed
- [ ] CRUD operations work
- [ ] Preview shows correctly
- [ ] Build successful
- [ ] Committed to git

---

## Change Log

| Date | Change | Author |
|------|--------|--------|
| 2025-12-08 | Story created with comprehensive context | Claude Opus 4.5 |
