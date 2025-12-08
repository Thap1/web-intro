# Story 4.7: Preview Before Publish

**Status:** ready-for-dev
**Epic:** 4 - Content Management System
**Story Key:** 4-7-preview-before-publish
**Created:** 2025-12-08

---

## Story

As an **admin**,
I want to **preview changes before publishing**,
so that **I can ensure content looks correct**.

---

## Acceptance Criteria

### AC1: Preview Button
- [ ] Preview button on all content forms
- [ ] Opens preview modal/drawer

### AC2: Preview Display
- [ ] Shows content with same styling as public portfolio
- [ ] Uses actual portfolio components
- [ ] Responsive preview (mobile/desktop toggle)

### AC3: Preview Actions
- [ ] Can close preview and continue editing
- [ ] Can save directly from preview
- [ ] Changes not saved until explicitly confirmed

### AC4: Live Preview (Optional)
- [ ] Real-time preview updates as typing
- [ ] Split-screen view option

---

## Tasks

- [ ] **Task 1: Create Preview Modal Component**
  - [ ] 1.1 Create `src/components/admin/ContentPreview.tsx`
  - [ ] 1.2 Reusable for all content types
  - [ ] 1.3 Mobile/Desktop toggle

- [ ] **Task 2: Integrate with Forms**
  - [ ] 2.1 Add Preview button to AboutForm
  - [ ] 2.2 Add Preview button to SkillForm
  - [ ] 2.3 Add Preview button to ExperienceForm
  - [ ] 2.4 Add Preview button to ProjectForm
  - [ ] 2.5 Add Preview button to ContactForm

- [ ] **Task 3: Preview Rendering**
  - [ ] 3.1 Import portfolio components
  - [ ] 3.2 Pass form data as props
  - [ ] 3.3 Match public styling exactly

- [ ] **Task 4: Responsive Preview**
  - [ ] 4.1 Add device toggle (mobile/tablet/desktop)
  - [ ] 4.2 Wrap content in responsive container

---

## Dev Notes

### Implementation

**ContentPreview Component:**
```typescript
// src/components/admin/ContentPreview.tsx
"use client"

import { useState } from "react"
import { Monitor, Tablet, Smartphone } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface ContentPreviewProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  children: React.ReactNode
}

const viewports = {
  mobile: { width: 375, label: "Mobile", icon: Smartphone },
  tablet: { width: 768, label: "Tablet", icon: Tablet },
  desktop: { width: 1280, label: "Desktop", icon: Monitor },
}

export function ContentPreview({
  open,
  onOpenChange,
  title,
  children,
}: ContentPreviewProps) {
  const [viewport, setViewport] = useState<keyof typeof viewports>("desktop")

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-[95vw] max-h-[90vh] overflow-hidden">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span>Preview: {title}</span>
            <div className="flex gap-1">
              {Object.entries(viewports).map(([key, { label, icon: Icon }]) => (
                <Button
                  key={key}
                  variant={viewport === key ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setViewport(key as keyof typeof viewports)}
                >
                  <Icon className="h-4 w-4" />
                </Button>
              ))}
            </div>
          </DialogTitle>
        </DialogHeader>
        <div className="overflow-auto">
          <div
            className={cn(
              "mx-auto bg-background rounded-lg border transition-all",
              viewport === "mobile" && "max-w-[375px]",
              viewport === "tablet" && "max-w-[768px]",
              viewport === "desktop" && "max-w-[1280px]"
            )}
          >
            {children}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
```

**Usage in Form:**
```typescript
import { ContentPreview } from "./ContentPreview"
import { AboutSection } from "@/components/portfolio/AboutSection"

// Inside AboutForm
<ContentPreview
  open={previewOpen}
  onOpenChange={setPreviewOpen}
  title="About Section"
>
  <AboutSection content={watch("content")} preview />
</ContentPreview>
```

### Portfolio Components Preview Props

Add `preview?: boolean` prop to portfolio components:
- When `preview=true`, use form data instead of database fetch
- Allows rendering with unsaved content

### UX Notes

- Preview opens in modal to not lose form state
- Device toggle helps verify responsive design
- Background dimmed to focus on preview

---

## References
- [Source: docs/prd.md#FR18]
- [Source: docs/ux-design-specification.md#Form Patterns]

---

## Change Log
| Date | Change | Author |
|------|--------|--------|
| 2025-12-08 | Story created | Claude Opus 4.5 |
