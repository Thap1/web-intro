# Story 3.2: Login Page UI

**Status:** ready-for-dev
**Epic:** 3 - Admin Authentication & Access
**Story Key:** 3-2-login-page-ui
**Created:** 2025-12-08

---

## Story

As an **admin**,
I want a **clean, professional login page**,
so that **I feel confident entering my credentials**.

---

## Acceptance Criteria

### AC1: Login Page Layout
**Given** I navigate to `/login`
**When** the page loads
**Then** I see a centered login form with:
- [ ] Portfolio logo/name at top
- [ ] Email input field with label
- [ ] Password input field with label and show/hide toggle
- [ ] "Sign In" button (primary style - cyan)
- [ ] Error message area (hidden by default)

### AC2: Form Validation
**Given** I am on the login page
**When** I interact with the form
**Then** validation shows:
- [ ] Email format validation on blur
- [ ] Required field indicators (asterisk or border)
- [ ] Clear error states with red border
- [ ] Error messages below each invalid field

### AC3: Loading State
**Given** I submit the login form
**When** the request is in progress
**Then**:
- [ ] Submit button shows spinner/loading indicator
- [ ] Submit button is disabled during loading
- [ ] Form inputs are disabled during loading

### AC4: Authentication Integration
**Given** I submit valid credentials
**When** Auth.js processes the login
**Then**:
- [ ] Success redirects to `/admin`
- [ ] Invalid credentials show error: "Invalid email or password"
- [ ] Server errors show: "An error occurred. Please try again."

### AC5: Dark Theme & Accessibility
**Given** I view the login page
**When** I check design and accessibility
**Then**:
- [ ] Page matches dark theme from UX Design (slate-900 background)
- [ ] Form is keyboard navigable (Tab between fields)
- [ ] All inputs have proper labels for screen readers
- [ ] Focus states are visible (cyan ring)
- [ ] Touch targets are minimum 44px on mobile

---

## Tasks / Subtasks

- [ ] **Task 1: Create Login Page Route** (AC: #1)
  - [ ] 1.1 Create `src/app/login/page.tsx`
  - [ ] 1.2 Add page metadata (title: "Login | Portfolio Le Huyen")
  - [ ] 1.3 Create centered layout with Card component

- [ ] **Task 2: Build Login Form Component** (AC: #1, #2)
  - [ ] 2.1 Create `src/components/auth/LoginForm.tsx`
  - [ ] 2.2 Add email Input with label
  - [ ] 2.3 Add password Input with label
  - [ ] 2.4 Add show/hide password toggle button
  - [ ] 2.5 Add Sign In Button (primary variant)
  - [ ] 2.6 Add error message display area

- [ ] **Task 3: Implement Form Validation** (AC: #2)
  - [ ] 3.1 Create Zod schema `src/schemas/login.ts`
  - [ ] 3.2 Integrate React Hook Form with zodResolver
  - [ ] 3.3 Add email format validation
  - [ ] 3.4 Add required field validation
  - [ ] 3.5 Display field-level error messages

- [ ] **Task 4: Add Loading State** (AC: #3)
  - [ ] 4.1 Track loading state with useState or form.formState.isSubmitting
  - [ ] 4.2 Add Loader2 spinner icon to button during loading
  - [ ] 4.3 Disable button and inputs during loading

- [ ] **Task 5: Integrate with Auth.js** (AC: #4)
  - [ ] 5.1 Import signIn from Auth.js
  - [ ] 5.2 Handle form submission with signIn("credentials", {...})
  - [ ] 5.3 Handle redirect on success
  - [ ] 5.4 Display error messages on failure
  - [ ] 5.5 Use toast for success/error feedback

- [ ] **Task 6: Style for Dark Theme** (AC: #5)
  - [ ] 6.1 Apply dark background (bg-slate-900 or bg-background)
  - [ ] 6.2 Style Card with slate-800 surface color
  - [ ] 6.3 Ensure text contrast meets WCAG AA (4.5:1)
  - [ ] 6.4 Add focus-visible ring styles

- [ ] **Task 7: Unit Testing** (AC: #1-#5)
  - [ ] 7.1 Create `src/__tests__/login.test.tsx`
  - [ ] 7.2 Test form renders correctly
  - [ ] 7.3 Test validation error display
  - [ ] 7.4 Test loading state
  - [ ] 7.5 Test form submission

---

## Dev Notes

### Technical Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| React Hook Form | Latest | Form state management |
| Zod | Latest | Schema validation |
| @hookform/resolvers | Latest | Zod integration |
| shadcn/ui | Latest | Input, Button, Card components |
| Lucide React | Latest | Icons (Eye, EyeOff, Loader2) |

### Critical Architecture Compliance

**MUST FOLLOW - From Architecture Document:**

1. **File Structure:**
```
src/
├── app/
│   └── login/
│       └── page.tsx           # Login page route
├── components/
│   └── auth/
│       └── LoginForm.tsx      # Login form component
├── schemas/
│   └── login.ts               # Zod validation schema
```

2. **Component Patterns:**
- Use shadcn/ui components (Input, Button, Card, Label)
- Client Component for form interactivity ("use client")
- Import icons from lucide-react

3. **Form Pattern (from Architecture):**
- React Hook Form for state
- Zod schemas for validation
- Error messages below fields

### Exact Implementation Code

**Step 1: Create Zod Schema**

`src/schemas/login.ts`:
```typescript
import { z } from "zod"

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required")
    .email("Invalid email format"),
  password: z
    .string()
    .min(1, "Password is required")
    .min(6, "Password must be at least 6 characters"),
})

export type LoginFormData = z.infer<typeof loginSchema>
```

**Step 2: Create Login Form Component**

`src/components/auth/LoginForm.tsx`:
```typescript
"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"
import { Eye, EyeOff, Loader2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { loginSchema, type LoginFormData } from "@/schemas/login"

export function LoginForm() {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  })

  async function onSubmit(data: LoginFormData) {
    setError(null)

    try {
      const result = await signIn("credentials", {
        email: data.email,
        password: data.password,
        redirect: false,
      })

      if (result?.error) {
        setError("Invalid email or password")
        return
      }

      router.push("/admin")
      router.refresh()
    } catch {
      setError("An error occurred. Please try again.")
    }
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-bold">
          Portfolio Le Huyen
        </CardTitle>
        <p className="text-muted-foreground">Sign in to admin dashboard</p>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email *</Label>
            <Input
              id="email"
              type="email"
              placeholder="admin@example.com"
              disabled={isSubmitting}
              {...register("email")}
              className={errors.email ? "border-red-500" : ""}
            />
            {errors.email && (
              <p className="text-sm text-red-500">{errors.email.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password *</Label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                disabled={isSubmitting}
                {...register("password")}
                className={errors.password ? "border-red-500 pr-10" : "pr-10"}
              />
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                onClick={() => setShowPassword(!showPassword)}
                disabled={isSubmitting}
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4 text-muted-foreground" />
                ) : (
                  <Eye className="h-4 w-4 text-muted-foreground" />
                )}
              </Button>
            </div>
            {errors.password && (
              <p className="text-sm text-red-500">{errors.password.message}</p>
            )}
          </div>

          {error && (
            <div className="rounded-md bg-red-500/10 p-3 text-sm text-red-500">
              {error}
            </div>
          )}

          <Button
            type="submit"
            className="w-full"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Signing in...
              </>
            ) : (
              "Sign In"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
```

**Step 3: Create Login Page**

`src/app/login/page.tsx`:
```typescript
import { Metadata } from "next"
import { LoginForm } from "@/components/auth/LoginForm"

export const metadata: Metadata = {
  title: "Login | Portfolio Le Huyen",
  description: "Sign in to admin dashboard",
}

export default function LoginPage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-background p-4">
      <LoginForm />
    </main>
  )
}
```

**Step 4: Install Additional Dependencies**

```bash
cd portfolio-le-huyen
npm install react-hook-form @hookform/resolvers zod
npx shadcn add label
```

### Dependencies

**Required (Story 3.1 prerequisite):**
- Auth.js v5 configured
- next-auth package installed

**Additional for this story:**
- react-hook-form
- @hookform/resolvers
- zod (may already be installed)
- shadcn/ui Label component

### UX Design Context

**From UX Specification:**

**Visual Design:**
- Background: `bg-background` (slate-900)
- Card: `bg-card` (slate-800)
- Primary Button: cyan-500
- Error: red-500
- Text: slate-200 (primary), slate-500 (muted)

**Form Patterns:**
- Labels above inputs
- Validation on blur
- Error messages in red below field
- Loading spinner in button

**Button Hierarchy:**
- Primary (cyan bg): Sign In button
- Ghost: Show/hide password toggle

### Previous Story Intelligence

**From Story 3-1:**
- Auth.js signIn function available from `@/lib/auth` or `next-auth/react`
- Credentials provider configured
- Session handling ready

**From Epic 1:**
- shadcn/ui components available: Input, Button, Card
- Need to add: Label (via `npx shadcn add label`)
- Dark theme CSS variables configured

---

### Project Structure Notes

**Expected Structure After This Story:**
```
portfolio-le-huyen/
├── src/
│   ├── app/
│   │   ├── login/
│   │   │   └── page.tsx          # NEW: Login page
│   │   └── ...
│   ├── components/
│   │   ├── auth/
│   │   │   └── LoginForm.tsx     # NEW: Login form
│   │   └── ui/
│   │       ├── label.tsx         # NEW: shadcn Label
│   │       └── ...
│   └── schemas/
│       └── login.ts              # NEW: Login validation
```

---

### References

- [Source: docs/architecture.md#Frontend Architecture]
- [Source: docs/ux-design-specification.md#UX Consistency Patterns]
- [Source: docs/ux-design-specification.md#Form Patterns]
- [Source: docs/epics.md#Story 3.2: Login Page UI]
- [Source: docs/prd.md#FR11 - Admin login]

---

## Dev Agent Record

### Context Reference
- Sprint Status: docs/sprint-artifacts/sprint-status.yaml
- Prerequisite: Story 3-1 (Auth.js Configuration)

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
- [x] Dependencies identified (Story 3-1, react-hook-form, zod)
- [x] UX design patterns documented
- [x] Success criteria measurable

Post-development validation:
- [ ] All acceptance criteria met
- [ ] All tasks completed
- [ ] Code follows naming conventions
- [ ] No TypeScript errors
- [ ] Build successful
- [ ] Unit tests passing
- [ ] Committed to git

---

## Change Log

| Date | Change | Author |
|------|--------|--------|
| 2025-12-08 | Story created with comprehensive context | Claude Opus 4.5 |
