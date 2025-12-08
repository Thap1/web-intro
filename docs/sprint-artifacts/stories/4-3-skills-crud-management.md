# Story 4.3: Skills CRUD Management

**Status:** ready-for-dev
**Epic:** 4 - Content Management System
**Story Key:** 4-3-skills-crud-management
**Created:** 2025-12-08

---

## Story

As an **admin**,
I want to **add, edit, and delete skills**,
so that **I can keep my skillset up to date**.

---

## Acceptance Criteria

### AC1: View Skills List
**Given** I am on the Skills management page (`/admin/skills`)
**When** I view the page
**Then**:
- [ ] Table/list of all skills with columns: Name, Category, Proficiency, Actions
- [ ] Skills grouped or filterable by category
- [ ] Total count displayed

### AC2: Add New Skill
**Given** I want to add a new skill
**When** I click "Add Skill" button
**Then**:
- [ ] Modal/form appears with fields: Name, Category (dropdown), Proficiency (slider 0-100)
- [ ] Click "Save" adds skill to list
- [ ] Success toast: "Skill added successfully"
- [ ] List refreshes with new skill

### AC3: Edit Existing Skill
**Given** I want to edit a skill
**When** I click Edit button on a skill
**Then**:
- [ ] Form pre-filled with current values
- [ ] Can update any field
- [ ] Save updates the skill
- [ ] Success toast: "Skill updated successfully"

### AC4: Delete Skill
**Given** I want to remove a skill
**When** I click Delete button
**Then**:
- [ ] Confirmation dialog: "Are you sure you want to delete this skill?"
- [ ] Confirm removes skill
- [ ] Success toast: "Skill deleted"
- [ ] List refreshes without deleted skill

### AC5: Reorder Skills (Optional)
**Given** I want to change display order
**When** I drag and drop skills
**Then**:
- [ ] Skills can be reordered via drag-and-drop
- [ ] New order persists to database
- [ ] Order reflects on public portfolio

---

## Tasks / Subtasks

- [ ] **Task 1: Create Skills Admin Page** (AC: #1)
  - [ ] 1.1 Create `src/app/admin/skills/page.tsx`
  - [ ] 1.2 Display skills in DataTable
  - [ ] 1.3 Add "Add Skill" button

- [ ] **Task 2: Create Skills API Routes** (AC: #1-#4)
  - [ ] 2.1 Create `src/app/api/admin/skills/route.ts` (GET, POST)
  - [ ] 2.2 Create `src/app/api/admin/skills/[id]/route.ts` (PUT, DELETE)
  - [ ] 2.3 Add authentication checks

- [ ] **Task 3: Create Skill Form Component** (AC: #2, #3)
  - [ ] 3.1 Create `src/components/admin/SkillForm.tsx`
  - [ ] 3.2 Add name input, category dropdown, proficiency slider
  - [ ] 3.3 Support create and edit modes

- [ ] **Task 4: Create Zod Schema** (AC: #2, #3)
  - [ ] 4.1 Create `src/schemas/skill.ts`
  - [ ] 4.2 Define validation for all fields

- [ ] **Task 5: Create TanStack Query Hooks** (AC: #1-#4)
  - [ ] 5.1 Create `src/hooks/useSkills.ts`
  - [ ] 5.2 Add useQuery for listing
  - [ ] 5.3 Add useMutation for create/update/delete

- [ ] **Task 6: Add Delete Confirmation Dialog** (AC: #4)
  - [ ] 6.1 Create `src/components/admin/DeleteConfirmDialog.tsx`
  - [ ] 6.2 Reusable for all CRUD sections

- [ ] **Task 7: Optional - Add Drag-and-Drop Reorder** (AC: #5)
  - [ ] 7.1 Install dnd-kit
  - [ ] 7.2 Implement drag-and-drop
  - [ ] 7.3 Create reorder API endpoint

- [ ] **Task 8: Testing** (AC: #1-#4)
  - [ ] 8.1 Test CRUD operations
  - [ ] 8.2 Test form validation
  - [ ] 8.3 Test delete confirmation

---

## Dev Notes

### Technical Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| TanStack Query | v5 | Data fetching/mutations |
| React Hook Form | Latest | Form state |
| Zod | Latest | Validation |
| shadcn/ui | Latest | Table, Dialog, Slider |
| dnd-kit | Optional | Drag-and-drop reorder |

### Critical Architecture Compliance

**MUST FOLLOW - From Architecture Document:**

1. **File Structure:**
```
src/
├── app/
│   ├── admin/
│   │   └── skills/
│   │       └── page.tsx
│   └── api/
│       └── admin/
│           └── skills/
│               ├── route.ts      # GET, POST
│               └── [id]/
│                   └── route.ts  # PUT, DELETE
├── components/
│   └── admin/
│       ├── SkillForm.tsx
│       ├── SkillsTable.tsx
│       └── DeleteConfirmDialog.tsx
├── hooks/
│   └── useSkills.ts
└── schemas/
    └── skill.ts
```

2. **API Endpoints:**
```
GET    /api/admin/skills       - List all skills
POST   /api/admin/skills       - Create skill
PUT    /api/admin/skills/[id]  - Update skill
DELETE /api/admin/skills/[id]  - Delete skill
```

### Exact Implementation Code

**Step 1: Create Zod Schema**

`src/schemas/skill.ts`:
```typescript
import { z } from "zod"

export const skillSchema = z.object({
  name: z.string().min(1, "Name is required").max(50, "Name too long"),
  category: z.string().min(1, "Category is required"),
  proficiency: z.number().min(0).max(100).default(80),
  order: z.number().optional(),
})

export type SkillFormData = z.infer<typeof skillSchema>

export const categories = [
  "Testing Tools",
  "Languages",
  "Frameworks",
  "Databases",
  "DevOps",
  "Other",
] as const
```

**Step 2: Create API Routes**

`src/app/api/admin/skills/route.ts`:
```typescript
import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { skillSchema } from "@/schemas/skill"

export async function GET() {
  const session = await auth()
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const skills = await prisma.skill.findMany({
      orderBy: { order: "asc" },
    })
    return NextResponse.json({ data: skills, count: skills.length })
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch skills" }, { status: 500 })
  }
}

export async function POST(request: Request) {
  const session = await auth()
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const body = await request.json()
    const validated = skillSchema.parse(body)

    const maxOrder = await prisma.skill.aggregate({ _max: { order: true } })
    const newOrder = (maxOrder._max.order ?? 0) + 1

    const skill = await prisma.skill.create({
      data: { ...validated, order: newOrder },
    })

    return NextResponse.json({ data: skill }, { status: 201 })
  } catch (error) {
    return NextResponse.json({ error: "Failed to create skill" }, { status: 500 })
  }
}
```

`src/app/api/admin/skills/[id]/route.ts`:
```typescript
import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { skillSchema } from "@/schemas/skill"

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  const session = await auth()
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const body = await request.json()
    const validated = skillSchema.parse(body)

    const skill = await prisma.skill.update({
      where: { id: params.id },
      data: validated,
    })

    return NextResponse.json({ data: skill })
  } catch (error) {
    return NextResponse.json({ error: "Failed to update skill" }, { status: 500 })
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: { id: string } }
) {
  const session = await auth()
  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    await prisma.skill.delete({ where: { id: params.id } })
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete skill" }, { status: 500 })
  }
}
```

**Step 3: Create TanStack Query Hook**

`src/hooks/useSkills.ts`:
```typescript
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { toast } from "sonner"
import type { SkillFormData } from "@/schemas/skill"

interface Skill {
  id: string
  name: string
  category: string
  proficiency: number
  order: number
  createdAt: string
}

export function useSkills() {
  return useQuery<{ data: Skill[]; count: number }>({
    queryKey: ["skills"],
    queryFn: async () => {
      const res = await fetch("/api/admin/skills")
      if (!res.ok) throw new Error("Failed to fetch")
      return res.json()
    },
  })
}

export function useCreateSkill() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (data: SkillFormData) => {
      const res = await fetch("/api/admin/skills", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error("Failed to create")
      return res.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["skills"] })
      queryClient.invalidateQueries({ queryKey: ["admin-stats"] })
      toast.success("Skill added successfully")
    },
    onError: () => toast.error("Failed to add skill"),
  })
}

export function useUpdateSkill() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({ id, data }: { id: string; data: SkillFormData }) => {
      const res = await fetch(`/api/admin/skills/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })
      if (!res.ok) throw new Error("Failed to update")
      return res.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["skills"] })
      toast.success("Skill updated successfully")
    },
    onError: () => toast.error("Failed to update skill"),
  })
}

export function useDeleteSkill() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/admin/skills/${id}`, { method: "DELETE" })
      if (!res.ok) throw new Error("Failed to delete")
      return res.json()
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["skills"] })
      queryClient.invalidateQueries({ queryKey: ["admin-stats"] })
      toast.success("Skill deleted")
    },
    onError: () => toast.error("Failed to delete skill"),
  })
}
```

**Step 4: Install Additional Components**

```bash
npx shadcn add slider select alert-dialog
```

### Database Model Reference

```prisma
model Skill {
  id          String   @id @default(cuid())
  name        String
  category    String
  proficiency Int      @default(80)
  order       Int      @default(0)
  createdAt   DateTime @default(now())
}
```

### Skill Categories (from PRD)

| Category | Example Skills |
|----------|----------------|
| Testing Tools | Playwright, Selenium, Postman, JMeter |
| Languages | JavaScript, TypeScript, Python |
| Frameworks | Jest, Cypress, pytest |
| DevOps | Git, CI/CD |
| Other | Agile, Documentation |

### UX Design Context

**Table Layout:**
- Columns: Name, Category, Proficiency (progress bar), Actions
- Actions: Edit (pencil), Delete (trash)
- Mobile: Cards instead of table

**Form Dialog:**
- Name: Input text
- Category: Select dropdown
- Proficiency: Slider 0-100 with value display

---

### References

- [Source: docs/epics.md#Story 4.3]
- [Source: docs/prd.md#FR14-FR17, FR25, FR27, FR45]
- [Source: docs/architecture.md#API & Communication Patterns]

---

## Dev Agent Record

### Context Reference
- Sprint Status: docs/sprint-artifacts/sprint-status.yaml
- Prerequisites: Story 4-1

### Agent Model Used
Claude Opus 4.5 (claude-opus-4-5-20251101)

---

## Story Validation Checklist

Pre-development validation:
- [x] Story has clear acceptance criteria
- [x] CRUD operations defined
- [x] API structure defined
- [x] Form fields documented

Post-development validation:
- [ ] All acceptance criteria met
- [ ] CRUD operations work
- [ ] Form validation works
- [ ] Delete confirmation works
- [ ] Build successful

---

## Change Log

| Date | Change | Author |
|------|--------|--------|
| 2025-12-08 | Story created | Claude Opus 4.5 |
