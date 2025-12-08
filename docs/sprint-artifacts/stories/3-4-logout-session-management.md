# Story 3.4: Logout & Session Management

**Status:** ready-for-dev
**Epic:** 3 - Admin Authentication & Access
**Story Key:** 3-4-logout-session-management
**Created:** 2025-12-08

---

## Story

As an **admin**,
I want to **log out and have my session expire after inactivity**,
so that **my account remains secure**.

---

## Acceptance Criteria

### AC1: Logout Functionality
**Given** I am logged in to the admin dashboard
**When** I click the "Logout" button
**Then**:
- [ ] My session is terminated immediately
- [ ] JWT cookie is cleared
- [ ] I am redirected to `/login`

### AC2: Logout Button Placement
**Given** I am in the admin dashboard
**When** I look for the logout option
**Then**:
- [ ] Logout button is visible in admin sidebar (desktop)
- [ ] Logout button is visible in admin header/menu (mobile)
- [ ] Button has clear "Logout" or "Sign Out" label with icon

### AC3: Session Expiration
**Given** my session has been inactive for 24 hours
**When** I try to access admin routes
**Then**:
- [ ] Session is automatically expired
- [ ] I am redirected to `/login`
- [ ] Message shows: "Session expired, please log in again"

### AC4: Logout Confirmation
**Given** I click the logout button
**When** logout is processing
**Then**:
- [ ] Brief loading state shown
- [ ] Success toast: "You have been logged out"
- [ ] Clean redirect to login page

### AC5: Security Cleanup
**Given** I log out
**When** the session ends
**Then**:
- [ ] All auth cookies are cleared
- [ ] Client-side auth state is cleared
- [ ] No cached admin data remains accessible

---

## Tasks / Subtasks

- [ ] **Task 1: Create Logout Button Component** (AC: #1, #2)
  - [ ] 1.1 Create `src/components/admin/LogoutButton.tsx`
  - [ ] 1.2 Add LogOut icon from lucide-react
  - [ ] 1.3 Style with ghost or destructive variant
  - [ ] 1.4 Add loading state during logout

- [ ] **Task 2: Implement Logout Logic** (AC: #1, #4)
  - [ ] 2.1 Use signOut from next-auth/react
  - [ ] 2.2 Configure redirect to /login
  - [ ] 2.3 Show success toast notification
  - [ ] 2.4 Handle errors gracefully

- [ ] **Task 3: Create Admin Layout with Sidebar** (AC: #2)
  - [ ] 3.1 Create `src/app/admin/layout.tsx`
  - [ ] 3.2 Create `src/components/admin/AdminSidebar.tsx`
  - [ ] 3.3 Add navigation links (placeholder for Epic 4)
  - [ ] 3.4 Add logout button at bottom of sidebar
  - [ ] 3.5 Create mobile header with logout option

- [ ] **Task 4: Session Expiration Message** (AC: #3)
  - [ ] 4.1 Add session expiry detection in middleware
  - [ ] 4.2 Pass "expired" query param when session times out
  - [ ] 4.3 Display expiration message on login page
  - [ ] 4.4 Clear message after new login

- [ ] **Task 5: Create Admin Dashboard Page** (AC: #2)
  - [ ] 5.1 Create `src/app/admin/page.tsx` (placeholder)
  - [ ] 5.2 Display welcome message with user name
  - [ ] 5.3 Show navigation to content sections (stubs)

- [ ] **Task 6: Testing** (AC: #1-#5)
  - [ ] 6.1 Manual test: Click logout → redirects to login
  - [ ] 6.2 Manual test: Verify cookies cleared after logout
  - [ ] 6.3 Manual test: Session expiry after 24h (or simulate)
  - [ ] 6.4 Unit test: LogoutButton component

---

## Dev Notes

### Technical Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| Auth.js | v5 | signOut function |
| next-auth/react | v5 | Client-side auth hooks |
| lucide-react | Latest | LogOut icon |
| sonner | Latest | Toast notifications |

### Critical Architecture Compliance

**MUST FOLLOW - From Architecture Document:**

1. **File Structure:**
```
src/
├── app/
│   └── admin/
│       ├── layout.tsx         # Admin layout with sidebar
│       └── page.tsx           # Admin dashboard home
├── components/
│   └── admin/
│       ├── AdminSidebar.tsx   # Sidebar with navigation + logout
│       ├── AdminHeader.tsx    # Mobile header with logout
│       └── LogoutButton.tsx   # Reusable logout button
```

2. **Security Requirements (from PRD):**
- FR12: Admin can log out of the admin dashboard
- FR43: System can expire admin sessions after inactivity
- NFR-S3: Session expiration 24 hours

3. **Component Pattern:**
- AdminSidebar: Desktop navigation
- AdminHeader: Mobile navigation (Sheet component)
- Logout at bottom of sidebar, prominent in mobile

### Exact Implementation Code

**Step 1: Create Logout Button**

`src/components/admin/LogoutButton.tsx`:
```typescript
"use client"

import { useState } from "react"
import { signOut } from "next-auth/react"
import { LogOut, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"

interface LogoutButtonProps {
  variant?: "default" | "ghost" | "destructive"
  showIcon?: boolean
  showText?: boolean
  className?: string
}

export function LogoutButton({
  variant = "ghost",
  showIcon = true,
  showText = true,
  className,
}: LogoutButtonProps) {
  const [isLoading, setIsLoading] = useState(false)

  async function handleLogout() {
    setIsLoading(true)

    try {
      await signOut({ callbackUrl: "/login" })
      toast.success("You have been logged out")
    } catch (error) {
      toast.error("Failed to log out. Please try again.")
      setIsLoading(false)
    }
  }

  return (
    <Button
      variant={variant}
      onClick={handleLogout}
      disabled={isLoading}
      className={className}
    >
      {isLoading ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : showIcon ? (
        <LogOut className="h-4 w-4" />
      ) : null}
      {showText && <span className={showIcon ? "ml-2" : ""}>
        {isLoading ? "Logging out..." : "Logout"}
      </span>}
    </Button>
  )
}
```

**Step 2: Create Admin Sidebar**

`src/components/admin/AdminSidebar.tsx`:
```typescript
"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  User,
  Briefcase,
  FolderKanban,
  Mail,
  Wrench,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { LogoutButton } from "./LogoutButton"

const navItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/about", label: "About", icon: User },
  { href: "/admin/skills", label: "Skills", icon: Wrench },
  { href: "/admin/experience", label: "Experience", icon: Briefcase },
  { href: "/admin/projects", label: "Projects", icon: FolderKanban },
  { href: "/admin/contact", label: "Contact", icon: Mail },
]

export function AdminSidebar() {
  const pathname = usePathname()

  return (
    <aside className="hidden md:flex w-64 flex-col bg-card border-r">
      {/* Header */}
      <div className="p-6 border-b">
        <h1 className="text-lg font-semibold">Admin Dashboard</h1>
        <p className="text-sm text-muted-foreground">Portfolio Le Huyen</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors",
                isActive
                  ? "bg-primary/10 text-primary font-medium"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          )
        })}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t">
        <LogoutButton
          variant="ghost"
          className="w-full justify-start text-muted-foreground hover:text-foreground"
        />
      </div>
    </aside>
  )
}
```

**Step 3: Create Admin Header (Mobile)**

`src/components/admin/AdminHeader.tsx`:
```typescript
"use client"

import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { AdminSidebar } from "./AdminSidebar"

export function AdminHeader() {
  return (
    <header className="md:hidden flex items-center justify-between p-4 border-b bg-card">
      <h1 className="text-lg font-semibold">Admin</h1>

      <Sheet>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon">
            <Menu className="h-5 w-5" />
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="p-0 w-64">
          <SheetHeader className="sr-only">
            <SheetTitle>Navigation Menu</SheetTitle>
          </SheetHeader>
          <AdminSidebar />
        </SheetContent>
      </Sheet>
    </header>
  )
}
```

**Step 4: Create Admin Layout**

`src/app/admin/layout.tsx`:
```typescript
import { Metadata } from "next"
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
    <div className="min-h-screen bg-background">
      <AdminHeader />
      <div className="flex">
        <AdminSidebar />
        <main className="flex-1 p-6">{children}</main>
      </div>
    </div>
  )
}
```

**Step 5: Create Admin Dashboard Page**

`src/app/admin/page.tsx`:
```typescript
import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default async function AdminDashboard() {
  const session = await auth()

  if (!session?.user) {
    redirect("/login")
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">Welcome back, {session.user.name || "Admin"}!</h1>
        <p className="text-muted-foreground">
          Manage your portfolio content from here.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">About</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Edit your personal introduction
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Skills</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Manage your technical skills
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Projects</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Showcase your best work
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
```

**Step 6: Update Login Page for Expiry Message**

Update `src/app/login/page.tsx`:
```typescript
import { Metadata } from "next"
import { LoginForm } from "@/components/auth/LoginForm"

export const metadata: Metadata = {
  title: "Login | Portfolio Le Huyen",
  description: "Sign in to admin dashboard",
}

export default function LoginPage({
  searchParams,
}: {
  searchParams: { expired?: string; callbackUrl?: string }
}) {
  return (
    <main className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="space-y-4">
        {searchParams.expired && (
          <div className="max-w-md rounded-md bg-amber-500/10 p-3 text-sm text-amber-500 text-center">
            Session expired. Please log in again.
          </div>
        )}
        <LoginForm callbackUrl={searchParams.callbackUrl} />
      </div>
    </main>
  )
}
```

### Session Configuration (from Story 3-1)

Already configured in `src/lib/auth.ts`:
```typescript
session: {
  strategy: "jwt",
  maxAge: 24 * 60 * 60, // 24 hours
}
```

### UX Design Context

**From UX Specification:**

**Sidebar Design:**
- Background: `bg-card` (slate-800)
- Border: `border-r` (slate-700)
- Active nav item: primary color highlight
- Logout at bottom, separated by border

**Mobile Navigation:**
- Sheet component from left
- Same nav items as sidebar
- Hamburger menu icon

**Logout Flow:**
- Loading state with spinner
- Success toast (emerald, 3s)
- Clean redirect, no flash

### Previous Story Intelligence

**From Story 3-1:**
- Auth.js signOut function available
- JWT session strategy
- 24-hour maxAge configured

**From Story 3-2:**
- Login page created
- Toast notifications (sonner) in use

**From Story 3-3:**
- Middleware protects /admin routes
- Session checking logic

---

### Project Structure Notes

**Expected Structure After This Story:**
```
portfolio-le-huyen/
├── src/
│   ├── app/
│   │   ├── admin/
│   │   │   ├── layout.tsx       # NEW: Admin layout
│   │   │   └── page.tsx         # NEW: Dashboard home
│   │   └── login/
│   │       └── page.tsx         # MODIFIED: Add expiry message
│   └── components/
│       └── admin/
│           ├── AdminSidebar.tsx  # NEW
│           ├── AdminHeader.tsx   # NEW
│           └── LogoutButton.tsx  # NEW
```

---

### References

- [Source: docs/architecture.md#Project Structure]
- [Source: docs/ux-design-specification.md#Admin Dashboard]
- [Source: docs/prd.md#FR12 - Admin logout]
- [Source: docs/prd.md#FR43 - Session expiration]
- [Source: docs/epics.md#Story 3.4: Logout & Session Management]

---

## Dev Agent Record

### Context Reference
- Sprint Status: docs/sprint-artifacts/sprint-status.yaml
- Prerequisites: Story 3-1, 3-2, 3-3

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
- [x] Component structure defined
- [x] UX patterns documented
- [x] Success criteria measurable

Post-development validation:
- [ ] All acceptance criteria met
- [ ] All tasks completed
- [ ] Logout clears session completely
- [ ] Mobile navigation works
- [ ] Session expiry handled
- [ ] Build successful
- [ ] Committed to git

---

## Change Log

| Date | Change | Author |
|------|--------|--------|
| 2025-12-08 | Story created with comprehensive context | Claude Opus 4.5 |
