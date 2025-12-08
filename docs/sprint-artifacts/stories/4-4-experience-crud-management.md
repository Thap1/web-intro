# Story 4.4: Experience CRUD Management

**Status:** ready-for-dev
**Epic:** 4 - Content Management System
**Story Key:** 4-4-experience-crud-management
**Created:** 2025-12-08

---

## Story

As an **admin**,
I want to **add, edit, and delete work experience entries**,
so that **I can keep my career history current**.

---

## Acceptance Criteria

### AC1: View Experience List
- [ ] List/timeline of all experience entries
- [ ] Columns: Company, Role, Duration, Description
- [ ] Sorted by start date (most recent first)

### AC2: Add New Experience
- [ ] Form: Company, Role, Start Date, End Date (optional), Description
- [ ] "Current position" checkbox disables End Date
- [ ] Success toast on save

### AC3: Edit Experience
- [ ] Form pre-filled with current values
- [ ] Save updates entry

### AC4: Delete Experience
- [ ] Confirmation dialog
- [ ] Success toast: "Experience deleted"

---

## Tasks

- [ ] Create `src/app/admin/experience/page.tsx`
- [ ] Create `src/app/api/admin/experience/route.ts` (GET, POST)
- [ ] Create `src/app/api/admin/experience/[id]/route.ts` (PUT, DELETE)
- [ ] Create `src/components/admin/ExperienceForm.tsx`
- [ ] Create `src/schemas/experience.ts`
- [ ] Create `src/hooks/useExperience.ts`

---

## Dev Notes

### Zod Schema
```typescript
// src/schemas/experience.ts
import { z } from "zod"

export const experienceSchema = z.object({
  company: z.string().min(1).max(100),
  role: z.string().min(1).max(100),
  startDate: z.string().min(1),
  endDate: z.string().nullable().optional(),
  description: z.string().min(10).max(2000),
  order: z.number().optional(),
})
```

### Database Model
```prisma
model Experience {
  id          String    @id @default(cuid())
  company     String
  role        String
  startDate   DateTime
  endDate     DateTime?
  description String    @db.Text
  order       Int       @default(0)
  createdAt   DateTime  @default(now())
}
```

### Additional Components
```bash
npx shadcn add calendar popover
```

---

## References
- [Source: docs/prd.md#FR14-FR17, FR26, FR28]

---

## Change Log
| Date | Change | Author |
|------|--------|--------|
| 2025-12-08 | Story created | Claude Opus 4.5 |
