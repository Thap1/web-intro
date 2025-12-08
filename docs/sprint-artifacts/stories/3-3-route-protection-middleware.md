# Story 3.3: Route Protection Middleware

**Status:** ready-for-dev
**Epic:** 3 - Admin Authentication & Access
**Story Key:** 3-3-route-protection-middleware
**Created:** 2025-12-08

---

## Story

As a **system**,
I want to **protect admin routes from unauthorized access**,
so that **only authenticated users can access the dashboard**.

---

## Acceptance Criteria

### AC1: Middleware Protection
**Given** a user tries to access `/admin/*` routes
**When** they are not authenticated
**Then**:
- [ ] They are redirected to `/login`
- [ ] Original URL is preserved for post-login redirect
- [ ] No admin content is visible before redirect

### AC2: Token Validation
**Given** the middleware checks authentication
**When** validating the session
**Then**:
- [ ] Valid JWT token in cookie is verified
- [ ] Token expiration is checked
- [ ] Invalid/expired tokens trigger redirect to login

### AC3: Public Route Access
**Given** a user accesses public routes
**When** they visit `/`, `/api/auth/*`, or `/login`
**Then**:
- [ ] No authentication check is performed
- [ ] Routes are accessible without login
- [ ] Performance is not impacted

### AC4: Post-Login Redirect
**Given** an unauthenticated user is redirected to login
**When** they successfully authenticate
**Then**:
- [ ] They are redirected to the originally requested URL
- [ ] Default redirect is `/admin` if no callback URL

### AC5: Edge Compatibility
**Given** the middleware runs on Vercel Edge
**When** deployed to production
**Then**:
- [ ] Middleware executes at the edge (fast response)
- [ ] No Node.js-only APIs used
- [ ] Auth.js Edge-compatible functions used

---

## Tasks / Subtasks

- [ ] **Task 1: Create Middleware File** (AC: #1, #3)
  - [ ] 1.1 Create `src/middleware.ts` at project root (src/)
  - [ ] 1.2 Export default middleware function
  - [ ] 1.3 Export config with matcher for `/admin/:path*`

- [ ] **Task 2: Implement Auth Check** (AC: #1, #2)
  - [ ] 2.1 Import `auth` from Auth.js configuration
  - [ ] 2.2 Get session using `auth()` helper
  - [ ] 2.3 Check if session exists and is valid
  - [ ] 2.4 Redirect to `/login` if not authenticated

- [ ] **Task 3: Configure Route Matcher** (AC: #3)
  - [ ] 3.1 Define matcher for protected routes: `/admin/:path*`
  - [ ] 3.2 Exclude public routes from middleware
  - [ ] 3.3 Exclude API routes except admin API
  - [ ] 3.4 Exclude static files and assets

- [ ] **Task 4: Implement Callback URL** (AC: #4)
  - [ ] 4.1 Capture original URL before redirect
  - [ ] 4.2 Add `callbackUrl` query parameter to login redirect
  - [ ] 4.3 Handle callback URL in login success flow

- [ ] **Task 5: Edge Compatibility Check** (AC: #5)
  - [ ] 5.1 Verify no Node.js-only APIs (fs, path, etc.)
  - [ ] 5.2 Use Auth.js edge-compatible imports
  - [ ] 5.3 Test middleware in development

- [ ] **Task 6: Testing** (AC: #1-#5)
  - [ ] 6.1 Manual test: Access /admin without auth → redirect
  - [ ] 6.2 Manual test: Access /admin with auth → allowed
  - [ ] 6.3 Manual test: Access / without auth → allowed
  - [ ] 6.4 Manual test: Login redirect preserves callback URL

---

## Dev Notes

### Technical Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js Middleware | 16.x | Route interception |
| Auth.js | v5 | Session validation |

### Critical Architecture Compliance

**MUST FOLLOW - From Architecture Document:**

1. **Middleware Location:**
```
src/
├── middleware.ts              # Next.js middleware (MUST be in src/ root)
```

2. **Security Requirements (NFR-S from PRD):**
- NFR-S4: Protected admin routes require authentication
- FR42: System can protect admin routes from unauthorized access

3. **Route Boundaries (from Architecture):**
| Boundary | Protection |
|----------|------------|
| Public (`/`) | None |
| Admin (`/admin/*`) | Auth middleware |
| Auth API (`/api/auth/*`) | Rate limiting only |
| Admin API (`/api/admin/*`) | Auth required |

### Exact Implementation Code

**Step 1: Create Middleware**

`src/middleware.ts`:
```typescript
import { auth } from "@/lib/auth"
import { NextResponse } from "next/server"

export default auth((req) => {
  const isLoggedIn = !!req.auth
  const isAdminRoute = req.nextUrl.pathname.startsWith("/admin")
  const isApiAdminRoute = req.nextUrl.pathname.startsWith("/api/admin")

  // Protect admin routes
  if ((isAdminRoute || isApiAdminRoute) && !isLoggedIn) {
    const loginUrl = new URL("/login", req.nextUrl.origin)
    loginUrl.searchParams.set("callbackUrl", req.nextUrl.pathname)
    return NextResponse.redirect(loginUrl)
  }

  return NextResponse.next()
})

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     * - api/auth (Auth.js routes)
     */
    "/((?!_next/static|_next/image|favicon.ico|.*\\..*|api/auth).*)",
  ],
}
```

**Alternative: More Explicit Matcher**

```typescript
export const config = {
  matcher: [
    "/admin/:path*",
    "/api/admin/:path*",
  ],
}
```

**Step 2: Update Auth Configuration for Middleware**

Ensure `src/lib/auth.ts` exports properly for middleware:

```typescript
import NextAuth from "next-auth"
import type { NextAuthConfig } from "next-auth"
// ... providers config

export const authConfig: NextAuthConfig = {
  providers: [], // Add providers
  pages: {
    signIn: "/login",
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user
      const isAdminRoute = nextUrl.pathname.startsWith("/admin")

      if (isAdminRoute) {
        if (isLoggedIn) return true
        return false // Redirect to login
      }

      return true
    },
  },
}

export const { auth, handlers, signIn, signOut } = NextAuth(authConfig)
```

### Route Protection Matrix

| Route Pattern | Auth Required | Middleware Action |
|---------------|---------------|-------------------|
| `/` | No | Pass through |
| `/login` | No | Pass through |
| `/api/auth/*` | No | Pass through |
| `/admin` | Yes | Check auth, redirect if not |
| `/admin/*` | Yes | Check auth, redirect if not |
| `/api/admin/*` | Yes | Check auth, return 401 if not |

### Important Notes

**Middleware Location:**
- MUST be at `src/middleware.ts` (inside src folder)
- NOT at project root `middleware.ts`

**Edge Runtime:**
- Middleware runs at Edge by default
- Cannot use Node.js APIs (fs, path, etc.)
- Auth.js v5 is Edge-compatible

**Callback URL Flow:**
1. User visits `/admin/projects`
2. Middleware checks auth → not logged in
3. Redirect to `/login?callbackUrl=/admin/projects`
4. User logs in successfully
5. Auth.js redirects to `/admin/projects`

### UX Design Context

**From UX Specification:**
- Unauthenticated access should feel seamless
- No flash of admin content before redirect
- Clear indication when session expires

**Error Handling:**
- Session expired: Redirect to `/login` with message
- API unauthorized: Return 401 JSON response

### Previous Story Intelligence

**From Story 3-1:**
- Auth.js v5 configured with JWT strategy
- `auth()` helper available for session checking
- Session includes user.id, user.email, user.name

**From Epic 1:**
- Next.js 16 with App Router
- Middleware supported

---

### Project Structure Notes

**Expected Structure After This Story:**
```
portfolio-le-huyen/
├── src/
│   ├── middleware.ts          # NEW: Route protection
│   ├── app/
│   │   ├── admin/
│   │   │   └── ...            # Protected routes
│   │   └── login/
│   │       └── page.tsx       # From Story 3-2
│   └── lib/
│       └── auth.ts            # From Story 3-1
```

---

### References

- [Source: docs/architecture.md#Authentication & Security]
- [Source: docs/architecture.md#API Boundaries]
- [Source: docs/prd.md#FR42 - Protect admin routes]
- [Source: docs/prd.md#NFR-S4 - Protected routes require auth]
- [Source: docs/epics.md#Story 3.3: Route Protection Middleware]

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
- [x] Route protection matrix defined
- [x] Edge compatibility considered
- [x] Success criteria measurable

Post-development validation:
- [ ] All acceptance criteria met
- [ ] All tasks completed
- [ ] Middleware runs without errors
- [ ] Protected routes redirect correctly
- [ ] Public routes accessible
- [ ] Callback URL preserved
- [ ] Build successful
- [ ] Committed to git

---

## Change Log

| Date | Change | Author |
|------|--------|--------|
| 2025-12-08 | Story created with comprehensive context | Claude Opus 4.5 |
