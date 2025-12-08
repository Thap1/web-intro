# Story 4.1: Admin Dashboard Layout & Navigation

**Status:** ready-for-dev
**Epic:** 4 - Content Management System
**Story Key:** 4-1-admin-dashboard-layout-navigation
**Created:** 2025-12-08

---

## Story

As an **admin**,
I want a **clear dashboard layout showing all content sections**,
so that **I can easily navigate to manage any part of my portfolio**.

---

## Acceptance Criteria

### AC1: Dashboard Layout
**Given** I am logged in to the admin dashboard
**When** I visit `/admin`
**Then** I see:
- [ ] Sidebar navigation with links to: About, Skills, Experience, Projects, Contact
- [ ] Main content area showing overview/stats
- [ ] Header with portfolio name and user info

### AC2: Navigation Sidebar (Desktop)
**Given** I am on desktop (width >= 768px)
**When** I view the dashboard
**Then**:
- [ ] Sidebar is fixed on the left (width: 256px)
- [ ] Active section is highlighted with primary color
- [ ] Each section shows item count (e.g., "Skills (12)")
- [ ] Logout button at bottom of sidebar

### AC3: Mobile Navigation
**Given** I am on mobile (width < 768px)
**When** I view the dashboard
**Then**:
- [ ] Sidebar is hidden, replaced by hamburger menu
- [ ] Clicking hamburger opens Sheet with navigation
- [ ] Same nav items as desktop sidebar
- [ ] Touch-friendly tap targets (44px minimum)

### AC4: Dashboard Overview
**Given** I am on the admin dashboard home
**When** the page loads
**Then**:
- [ ] Welcome message with admin name
- [ ] Quick stats cards showing content counts
- [ ] Quick links to each content section

### AC5: Responsive Design
**Given** I resize the browser
**When** crossing breakpoints
**Then**:
- [ ] Smooth transition between mobile/desktop layouts
- [ ] No layout breaks or overflow
- [ ] All content remains accessible

---

## Tasks / Subtasks

- [ ] **Task 1: Enhance Admin Layout** (AC: #1, #2, #3)
  - [ ] 1.1 Update `src/app/admin/layout.tsx` with responsive design
  - [ ] 1.2 Add SessionProvider wrapper for client components
  - [ ] 1.3 Implement responsive grid layout

- [ ] **Task 2: Update Admin Sidebar** (AC: #2)
  - [ ] 2.1 Update `src/components/admin/AdminSidebar.tsx`
  - [ ] 2.2 Add item counts fetched from database
  - [ ] 2.3 Style active state with primary color
  - [ ] 2.4 Add icons for each section

- [ ] **Task 3: Update Mobile Navigation** (AC: #3)
  - [ ] 3.1 Update `src/components/admin/AdminHeader.tsx`
  - [ ] 3.2 Ensure Sheet closes on navigation
  - [ ] 3.3 Add user info in mobile header

- [ ] **Task 4: Create Dashboard Home Page** (AC: #4)
  - [ ] 4.1 Update `src/app/admin/page.tsx`
  - [ ] 4.2 Create stat cards component
  - [ ] 4.3 Fetch counts from database
  - [ ] 4.4 Add quick action links

- [ ] **Task 5: Create API Routes for Counts** (AC: #4)
  - [ ] 5.1 Create `src/app/api/admin/stats/route.ts`
  - [ ] 5.2 Return counts for all content types
  - [ ] 5.3 Cache results for performance

- [ ] **Task 6: Testing** (AC: #1-#5)
  - [ ] 6.1 Test navigation on desktop
  - [ ] 6.2 Test navigation on mobile
  - [ ] 6.3 Test responsive breakpoints
  - [ ] 6.4 Test stats loading

---

## Dev Notes

### Technical Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| TanStack Query | v5 | Data fetching for stats |
| shadcn/ui | Latest | Card, Sheet components |
| Prisma | 7.x | Database queries |
| lucide-react | Latest | Navigation icons |

### Critical Architecture Compliance

**MUST FOLLOW - From Architecture Document:**

1. **File Structure:**
```
src/
├── app/
│   └── admin/
│       ├── layout.tsx           # Admin layout (enhanced)
│       ├── page.tsx             # Dashboard home (enhanced)
│       ├── about/page.tsx       # (Story 4-2)
│       ├── skills/page.tsx      # (Story 4-3)
│       ├── experience/page.tsx  # (Story 4-4)
│       ├── projects/page.tsx    # (Story 4-5)
│       └── contact/page.tsx     # (Story 4-6)
├── components/
│   └── admin/
│       ├── AdminSidebar.tsx     # Enhanced with counts
│       ├── AdminHeader.tsx      # Enhanced mobile
│       ├── DashboardStats.tsx   # NEW: Stats cards
│       └── LogoutButton.tsx     # From Story 3-4
```

2. **Data Flow (from Architecture):**
```
Admin Dashboard → TanStack Query → API Route → Prisma → PostgreSQL
```

3. **API Response Format:**
```json
{
  "data": {
    "about": 1,
    "skills": 12,
    "experience": 5,
    "projects": 8,
    "contact": 1
  }
}
```

### Exact Implementation Code

**Step 1: Install TanStack Query**

```bash
cd portfolio-le-huyen
npm install @tanstack/react-query
```

**Step 2: Create Query Provider**

`src/providers/QueryProvider.tsx`:
```typescript
"use client"

import { QueryClient, QueryClientProvider } from "@tanstack/react-query"
import { useState } from "react"

export function QueryProvider({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 60 * 1000, // 1 minute
          },
        },
      })
  )

  return (
    <QueryClientProvider client={queryClient}>
      {children}
    </QueryClientProvider>
  )
}
```

**Step 3: Create Stats API Route**

`src/app/api/admin/stats/route.ts`:
```typescript
import { NextResponse } from "next/server"
import { auth } from "@/lib/auth"
import { prisma } from "@/lib/prisma"

export async function GET() {
  const session = await auth()

  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  try {
    const [aboutCount, skillsCount, experienceCount, projectsCount, contactCount] =
      await Promise.all([
        prisma.about.count(),
        prisma.skill.count(),
        prisma.experience.count(),
        prisma.project.count(),
        prisma.contact.count(),
      ])

    return NextResponse.json({
      data: {
        about: aboutCount,
        skills: skillsCount,
        experience: experienceCount,
        projects: projectsCount,
        contact: contactCount,
      },
    })
  } catch (error) {
    console.error("Failed to fetch stats:", error)
    return NextResponse.json(
      { error: "Failed to fetch stats" },
      { status: 500 }
    )
  }
}
```

**Step 4: Create Dashboard Stats Component**

`src/components/admin/DashboardStats.tsx`:
```typescript
"use client"

import { useQuery } from "@tanstack/react-query"
import Link from "next/link"
import {
  User,
  Wrench,
  Briefcase,
  FolderKanban,
  Mail,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"

const sections = [
  { key: "about", label: "About", icon: User, href: "/admin/about" },
  { key: "skills", label: "Skills", icon: Wrench, href: "/admin/skills" },
  { key: "experience", label: "Experience", icon: Briefcase, href: "/admin/experience" },
  { key: "projects", label: "Projects", icon: FolderKanban, href: "/admin/projects" },
  { key: "contact", label: "Contact", icon: Mail, href: "/admin/contact" },
]

async function fetchStats() {
  const res = await fetch("/api/admin/stats")
  if (!res.ok) throw new Error("Failed to fetch stats")
  return res.json()
}

export function DashboardStats() {
  const { data, isLoading, error } = useQuery({
    queryKey: ["admin-stats"],
    queryFn: fetchStats,
  })

  if (error) {
    return (
      <div className="text-red-500">Failed to load statistics</div>
    )
  }

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {sections.map((section) => (
        <Link key={section.key} href={section.href}>
          <Card className="hover:bg-muted/50 transition-colors cursor-pointer">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">
                {section.label}
              </CardTitle>
              <section.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              {isLoading ? (
                <Skeleton className="h-8 w-16" />
              ) : (
                <div className="text-2xl font-bold">
                  {data?.data?.[section.key] ?? 0}
                </div>
              )}
              <p className="text-xs text-muted-foreground">
                {section.key === "about" || section.key === "contact"
                  ? "entry"
                  : "items"}
              </p>
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  )
}
```

**Step 5: Update Admin Dashboard Page**

`src/app/admin/page.tsx`:
```typescript
import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import { DashboardStats } from "@/components/admin/DashboardStats"

export default async function AdminDashboard() {
  const session = await auth()

  if (!session?.user) {
    redirect("/login")
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">
          Welcome back, {session.user.name || "Admin"}!
        </h1>
        <p className="text-muted-foreground">
          Manage your portfolio content from here.
        </p>
      </div>

      <DashboardStats />
    </div>
  )
}
```

**Step 6: Update Admin Layout with QueryProvider**

`src/app/admin/layout.tsx`:
```typescript
import { Metadata } from "next"
import { SessionProvider } from "next-auth/react"
import { QueryProvider } from "@/providers/QueryProvider"
import { AdminSidebar } from "@/components/admin/AdminSidebar"
import { AdminHeader } from "@/components/admin/AdminHeader"

export const metadata: Metadata = {
  title: "Admin Dashboard | Portfolio Le Huyen",
  description: "Manage your portfolio content",
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <SessionProvider>
      <QueryProvider>
        <div className="min-h-screen bg-background">
          <AdminHeader />
          <div className="flex">
            <AdminSidebar />
            <main className="flex-1 p-6">{children}</main>
          </div>
        </div>
      </QueryProvider>
    </SessionProvider>
  )
}
```

### Navigation Items

| Section | Icon | Route | Description |
|---------|------|-------|-------------|
| Dashboard | LayoutDashboard | /admin | Overview & stats |
| About | User | /admin/about | Personal intro |
| Skills | Wrench | /admin/skills | Technical skills |
| Experience | Briefcase | /admin/experience | Work history |
| Projects | FolderKanban | /admin/projects | Project showcase |
| Contact | Mail | /admin/contact | Contact info |

### UX Design Context

**From UX Specification:**

**Sidebar Design:**
- Width: 256px (w-64)
- Background: `bg-card` (slate-800)
- Border: `border-r` (slate-700)
- Active item: `bg-primary/10 text-primary`

**Stats Cards:**
- Grid: 1 col mobile, 2 col tablet, 3 col desktop
- Hover effect: `hover:bg-muted/50`
- Icon color: `text-muted-foreground`

**Mobile:**
- Hamburger menu at top right
- Sheet slides from left
- Same nav structure as sidebar

### Previous Story Intelligence

**From Story 3-4:**
- AdminSidebar and AdminHeader already created
- LogoutButton component available
- Basic admin layout exists

**From Epic 1:**
- shadcn/ui Card, Skeleton components available
- Dark theme configured

---

### Project Structure Notes

**Expected Structure After This Story:**
```
portfolio-le-huyen/
├── src/
│   ├── app/
│   │   ├── admin/
│   │   │   ├── layout.tsx       # ENHANCED: QueryProvider
│   │   │   └── page.tsx         # ENHANCED: Stats dashboard
│   │   └── api/
│   │       └── admin/
│   │           └── stats/
│   │               └── route.ts # NEW: Stats API
│   ├── components/
│   │   └── admin/
│   │       ├── DashboardStats.tsx # NEW
│   │       └── ...
│   └── providers/
│       └── QueryProvider.tsx    # NEW
```

---

### References

- [Source: docs/architecture.md#Frontend Architecture]
- [Source: docs/architecture.md#API & Communication Patterns]
- [Source: docs/ux-design-specification.md#Admin Dashboard]
- [Source: docs/epics.md#Story 4.1]
- [Source: docs/prd.md#FR13 - Dashboard showing all sections]
- [Source: docs/prd.md#FR20 - Mobile admin access]

---

## Dev Agent Record

### Context Reference
- Sprint Status: docs/sprint-artifacts/sprint-status.yaml
- Prerequisites: Epic 3 (Authentication)

### Agent Model Used
Claude Opus 4.5 (claude-opus-4-5-20251101)

### Debug Log References
<!-- To be filled during implementation -->

### Completion Notes List
<!-- To be filled during implementation -->

### File List
<!-- To be filled during implementation -->

---

## Story Validation Checklist

Pre-development validation:
- [x] Story has clear acceptance criteria
- [x] Technical requirements documented
- [x] Architecture compliance noted
- [x] API structure defined
- [x] UX patterns documented
- [x] Success criteria measurable

Post-development validation:
- [ ] All acceptance criteria met
- [ ] All tasks completed
- [ ] Navigation works on all breakpoints
- [ ] Stats load correctly
- [ ] Build successful
- [ ] Committed to git

---

## Change Log

| Date | Change | Author |
|------|--------|--------|
| 2025-12-08 | Story created with comprehensive context | Claude Opus 4.5 |
