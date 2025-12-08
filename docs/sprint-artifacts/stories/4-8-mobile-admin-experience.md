# Story 4.8: Mobile Admin Experience

**Status:** ready-for-dev
**Epic:** 4 - Content Management System
**Story Key:** 4-8-mobile-admin-experience
**Created:** 2025-12-08

---

## Story

As an **admin**,
I want to **manage content from my mobile device**,
so that **I can make quick updates anywhere**.

---

## Acceptance Criteria

### AC1: Mobile Navigation
- [ ] Hamburger menu opens navigation sheet
- [ ] All admin sections accessible
- [ ] Touch-friendly tap targets (min 44px)

### AC2: Mobile Forms
- [ ] Forms usable on small screens
- [ ] Inputs sized appropriately
- [ ] Keyboard doesn't obscure inputs
- [ ] Labels visible and clear

### AC3: Mobile Tables/Lists
- [ ] Tables convert to cards on mobile
- [ ] Actions easily tappable
- [ ] Swipe gestures for edit/delete (optional)

### AC4: Touch Interactions
- [ ] All buttons minimum 44x44px
- [ ] Adequate spacing between tappable elements
- [ ] No hover-only interactions
- [ ] Clear active/pressed states

### AC5: Performance
- [ ] Fast load on mobile networks
- [ ] Minimal layout shift
- [ ] Optimized images

---

## Tasks

- [ ] **Task 1: Audit Current Mobile Experience**
  - [ ] 1.1 Test all admin pages on mobile viewport
  - [ ] 1.2 Identify touch target issues
  - [ ] 1.3 Document layout problems

- [ ] **Task 2: Fix Navigation**
  - [ ] 2.1 Ensure AdminHeader Sheet works correctly
  - [ ] 2.2 Add close on navigation
  - [ ] 2.3 Test all nav links

- [ ] **Task 3: Optimize Forms for Mobile**
  - [ ] 3.1 Stack form fields vertically
  - [ ] 3.2 Full-width inputs on mobile
  - [ ] 3.3 Larger touch targets for buttons
  - [ ] 3.4 Test keyboard behavior

- [ ] **Task 4: Responsive Tables**
  - [ ] 4.1 Create responsive table/card component
  - [ ] 4.2 Apply to Skills, Experience, Projects lists
  - [ ] 4.3 Mobile-friendly action buttons

- [ ] **Task 5: Touch Target Fixes**
  - [ ] 5.1 Audit all interactive elements
  - [ ] 5.2 Add minimum size classes
  - [ ] 5.3 Add spacing between targets

- [ ] **Task 6: Testing**
  - [ ] 6.1 Test on real mobile device
  - [ ] 6.2 Test on Chrome DevTools mobile
  - [ ] 6.3 Test different orientations

---

## Dev Notes

### Mobile-First CSS Utilities

```typescript
// Minimum touch target utility
// Add to components
className="min-h-[44px] min-w-[44px]"

// Mobile-only full width
className="w-full md:w-auto"

// Stack on mobile, row on desktop
className="flex flex-col md:flex-row gap-2"
```

### Responsive Table Component

```typescript
// src/components/admin/ResponsiveTable.tsx
"use client"

import { useMediaQuery } from "@/hooks/useMediaQuery"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface Column<T> {
  key: keyof T
  label: string
  render?: (value: T[keyof T], item: T) => React.ReactNode
}

interface ResponsiveTableProps<T> {
  data: T[]
  columns: Column<T>[]
  actions?: (item: T) => React.ReactNode
  cardTitle?: (item: T) => string
}

export function ResponsiveTable<T extends { id: string }>({
  data,
  columns,
  actions,
  cardTitle,
}: ResponsiveTableProps<T>) {
  const isMobile = useMediaQuery("(max-width: 768px)")

  if (isMobile) {
    return (
      <div className="space-y-4">
        {data.map((item) => (
          <Card key={item.id}>
            <CardHeader className="pb-2">
              <CardTitle className="text-lg">
                {cardTitle ? cardTitle(item) : String(item[columns[0].key])}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {columns.slice(1).map((col) => (
                <div key={String(col.key)} className="flex justify-between">
                  <span className="text-muted-foreground">{col.label}:</span>
                  <span>
                    {col.render
                      ? col.render(item[col.key], item)
                      : String(item[col.key])}
                  </span>
                </div>
              ))}
              {actions && (
                <div className="flex gap-2 pt-2 border-t">
                  {actions(item)}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  return (
    <Table>
      <TableHeader>
        <TableRow>
          {columns.map((col) => (
            <TableHead key={String(col.key)}>{col.label}</TableHead>
          ))}
          {actions && <TableHead>Actions</TableHead>}
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((item) => (
          <TableRow key={item.id}>
            {columns.map((col) => (
              <TableCell key={String(col.key)}>
                {col.render
                  ? col.render(item[col.key], item)
                  : String(item[col.key])}
              </TableCell>
            ))}
            {actions && <TableCell>{actions(item)}</TableCell>}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
```

### useMediaQuery Hook

```typescript
// src/hooks/useMediaQuery.ts
import { useState, useEffect } from "react"

export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false)

  useEffect(() => {
    const media = window.matchMedia(query)
    if (media.matches !== matches) {
      setMatches(media.matches)
    }
    const listener = () => setMatches(media.matches)
    media.addEventListener("change", listener)
    return () => media.removeEventListener("change", listener)
  }, [matches, query])

  return matches
}
```

### Mobile Testing Checklist

**Navigation:**
- [ ] Hamburger menu visible on mobile
- [ ] Sheet opens/closes smoothly
- [ ] All links work
- [ ] Sheet closes after navigation

**Forms:**
- [ ] All inputs accessible
- [ ] Keyboard shows appropriate type
- [ ] Submit button always visible
- [ ] Error messages readable

**Tables/Lists:**
- [ ] Data visible on small screens
- [ ] Actions tappable
- [ ] Pagination/scroll works

**General:**
- [ ] No horizontal scroll
- [ ] Text readable without zoom
- [ ] Images load quickly
- [ ] Touch feedback on all buttons

---

## References
- [Source: docs/prd.md#FR20]
- [Source: docs/ux-design-specification.md#Responsive Design]

---

## Change Log
| Date | Change | Author |
|------|--------|--------|
| 2025-12-08 | Story created | Claude Opus 4.5 |
