# Story 4.6: Contact Information Management

**Status:** ready-for-dev
**Epic:** 4 - Content Management System
**Story Key:** 4-6-contact-information-management
**Created:** 2025-12-08

---

## Story

As an **admin**,
I want to **update my contact information and social links**,
so that **recruiters can reach me**.

---

## Acceptance Criteria

### AC1: View Contact Info
- [ ] Current email, phone, social links displayed
- [ ] All fields editable
- [ ] Last updated timestamp shown

### AC2: Edit Contact Info
- [ ] Email input with validation
- [ ] Phone input (optional)
- [ ] LinkedIn, GitHub, Twitter URL inputs

### AC3: Save Contact Info
- [ ] Success toast: "Contact information updated"
- [ ] Portfolio contact section updates

### AC4: Validation
- [ ] Email format validated
- [ ] URLs validated (must be valid if provided)

---

## Tasks

- [ ] Create `src/app/admin/contact/page.tsx`
- [ ] Create `src/app/api/admin/contact/route.ts` (GET, PUT)
- [ ] Create `src/components/admin/ContactForm.tsx`
- [ ] Create `src/schemas/contact.ts`
- [ ] Create `src/hooks/useContact.ts`

---

## Dev Notes

### Zod Schema
```typescript
// src/schemas/contact.ts
import { z } from "zod"

export const contactSchema = z.object({
  email: z.string().email("Invalid email"),
  phone: z.string().max(20).optional().or(z.literal("")),
  linkedin: z.string().url().optional().or(z.literal("")),
  github: z.string().url().optional().or(z.literal("")),
  twitter: z.string().url().optional().or(z.literal("")),
})
```

### Database Model
```prisma
model Contact {
  id        String   @id @default(cuid())
  email     String
  phone     String?
  linkedin  String?
  github    String?
  twitter   String?
  updatedAt DateTime @updatedAt
}
```

---

## References
- [Source: docs/prd.md#FR14-FR16, FR34-FR36]

---

## Change Log
| Date | Change | Author |
|------|--------|--------|
| 2025-12-08 | Story created | Claude Opus 4.5 |
