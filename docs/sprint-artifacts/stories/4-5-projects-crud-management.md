# Story 4.5: Projects CRUD Management

**Status:** ready-for-dev
**Epic:** 4 - Content Management System
**Story Key:** 4-5-projects-crud-management
**Created:** 2025-12-08

---

## Story

As an **admin**,
I want to **add, edit, and delete projects**,
so that **I can showcase my best work**.

---

## Acceptance Criteria

### AC1: View Projects List
- [ ] Grid/list of all projects: Title, Technologies, Featured status
- [ ] Featured projects highlighted
- [ ] Total count displayed

### AC2: Add New Project
- [ ] Form: Title, Description, Technologies (tags), Outcomes, GitHub URL, Live URL, Featured
- [ ] Image upload placeholder (Story 5-1)
- [ ] Success toast on save

### AC3: Edit Project
- [ ] Form pre-filled with current values
- [ ] Save updates project

### AC4: Delete Project
- [ ] Confirmation dialog
- [ ] Success toast: "Project deleted"

### AC5: Mark as Featured
- [ ] Toggle featured status
- [ ] Featured projects appear first

---

## Tasks

- [ ] Create `src/app/admin/projects/page.tsx`
- [ ] Create `src/app/api/admin/projects/route.ts` (GET, POST)
- [ ] Create `src/app/api/admin/projects/[id]/route.ts` (PUT, DELETE)
- [ ] Create `src/components/admin/ProjectForm.tsx`
- [ ] Create `src/schemas/project.ts`
- [ ] Create `src/hooks/useProjects.ts`

---

## Dev Notes

### Zod Schema
```typescript
// src/schemas/project.ts
import { z } from "zod"

export const projectSchema = z.object({
  title: z.string().min(1).max(100),
  description: z.string().min(20).max(2000),
  technologies: z.array(z.string()).min(1),
  outcomes: z.string().max(500).optional(),
  githubUrl: z.string().url().optional().or(z.literal("")),
  liveUrl: z.string().url().optional().or(z.literal("")),
  imageUrl: z.string().optional(),
  featured: z.boolean().default(false),
  order: z.number().optional(),
})
```

### Database Model
```prisma
model Project {
  id           String   @id @default(cuid())
  title        String
  description  String   @db.Text
  technologies String[]
  outcomes     String?
  githubUrl    String?
  liveUrl      String?
  imageUrl     String?
  featured     Boolean  @default(false)
  order        Int      @default(0)
  createdAt    DateTime @default(now())
}
```

### Technologies Input
- Tag input with Enter to add
- Removable badges
- Autocomplete from existing

---

## References
- [Source: docs/prd.md#FR14-FR17, FR29-FR33]

---

## Change Log
| Date | Change | Author |
|------|--------|--------|
| 2025-12-08 | Story created | Claude Opus 4.5 |
