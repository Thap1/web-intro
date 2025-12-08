# Story 3.1: Auth.js Configuration & Login API

**Status:** ready-for-dev
**Epic:** 3 - Admin Authentication & Access
**Story Key:** 3-1-authjs-configuration-login-api
**Created:** 2025-12-08

---

## Story

As an **admin**,
I want to **log in with my email and password**,
so that **I can access the admin dashboard securely**.

---

## Acceptance Criteria

### AC1: Auth.js v5 Configuration
**Given** the Next.js project is set up (Epic 1 completed)
**When** I configure Auth.js v5
**Then**:
- [ ] Auth.js v5 (next-auth@beta) is installed
- [ ] Configuration file `src/lib/auth.ts` exports `auth`, `signIn`, `signOut`, `handlers`
- [ ] Credentials provider configured for email/password authentication
- [ ] JWT strategy with HTTP-only cookies enabled
- [ ] Session callback returns user info (id, email, name)
- [ ] 24-hour session expiration configured

### AC2: API Route Setup
**Given** Auth.js is configured
**When** I set up the API routes
**Then**:
- [ ] API route at `src/app/api/auth/[...nextauth]/route.ts` handles all auth requests
- [ ] Route exports GET and POST handlers from Auth.js
- [ ] CSRF protection is enabled (Auth.js built-in)

### AC3: User Authentication Logic
**Given** valid credentials exist in database
**When** I submit email and password
**Then**:
- [ ] Password is verified using bcrypt comparison
- [ ] Successful auth returns user object with id, email, name
- [ ] Invalid credentials return null (triggers error)
- [ ] User data is fetched from Prisma User model

### AC4: Rate Limiting (Security)
**Given** the login endpoint is configured
**When** multiple login attempts are made
**Then**:
- [ ] Rate limiting allows max 5 attempts per minute per IP
- [ ] Exceeded attempts return 429 Too Many Requests
- [ ] Lockout message: "Too many login attempts. Please try again later."

### AC5: Error Handling
**Given** authentication fails
**When** I check the error response
**Then**:
- [ ] Invalid email/password shows: "Invalid email or password"
- [ ] Server errors show generic: "An error occurred during sign in"
- [ ] Rate limit exceeded shows lockout message
- [ ] No sensitive information leaked in errors

---

## Tasks / Subtasks

- [ ] **Task 1: Install Auth.js Dependencies** (AC: #1)
  - [ ] 1.1 Install `next-auth@beta` (v5)
  - [ ] 1.2 Install `bcryptjs` for password hashing
  - [ ] 1.3 Install `@types/bcryptjs` for TypeScript
  - [ ] 1.4 Verify package.json updates

- [ ] **Task 2: Create Auth Configuration** (AC: #1, #3)
  - [ ] 2.1 Create `src/lib/auth.ts` with Auth.js v5 configuration
  - [ ] 2.2 Configure Credentials provider with authorize function
  - [ ] 2.3 Set up JWT strategy with HTTP-only cookies
  - [ ] 2.4 Configure session callback to include user info
  - [ ] 2.5 Set maxAge to 24 hours (86400 seconds)
  - [ ] 2.6 Configure pages.signIn to '/login'

- [ ] **Task 3: Create API Route Handler** (AC: #2)
  - [ ] 3.1 Create `src/app/api/auth/[...nextauth]/route.ts`
  - [ ] 3.2 Export GET and POST handlers from Auth.js handlers
  - [ ] 3.3 Verify route responds at `/api/auth/signin`, `/api/auth/signout`, etc.

- [ ] **Task 4: Implement Password Verification** (AC: #3)
  - [ ] 4.1 Import bcryptjs in auth config
  - [ ] 4.2 Implement password comparison in authorize function
  - [ ] 4.3 Query User model via Prisma for email lookup
  - [ ] 4.4 Return user object on success, null on failure

- [ ] **Task 5: Add Rate Limiting** (AC: #4)
  - [ ] 5.1 Create `src/lib/rate-limit.ts` utility
  - [ ] 5.2 Implement in-memory rate limiter (5 attempts/minute)
  - [ ] 5.3 Apply rate limiting to signIn callback
  - [ ] 5.4 Return appropriate error messages on rate limit exceeded

- [ ] **Task 6: Configure Environment Variables** (AC: #1, #2)
  - [ ] 6.1 Add `NEXTAUTH_SECRET` to `.env.local` (generate with `openssl rand -base64 32`)
  - [ ] 6.2 Add `NEXTAUTH_URL` (http://localhost:3000 for dev)
  - [ ] 6.3 Update `.env.example` with required variables
  - [ ] 6.4 Verify environment variables loaded correctly

- [ ] **Task 7: Create Seed Admin User** (AC: #3)
  - [ ] 7.1 Update `prisma/seed.ts` to create admin user
  - [ ] 7.2 Hash password with bcrypt (cost factor 10)
  - [ ] 7.3 Run seed: `npx prisma db seed`
  - [ ] 7.4 Verify admin user exists in database

- [ ] **Task 8: Unit Testing** (AC: #1-#5)
  - [ ] 8.1 Create `src/__tests__/auth.test.ts`
  - [ ] 8.2 Test password hashing/verification
  - [ ] 8.3 Test rate limiting logic
  - [ ] 8.4 Test session configuration
  - [ ] 8.5 Ensure >80% coverage for auth-related code

---

## Dev Notes

### Technical Stack (from Architecture)

| Technology | Version | Purpose |
|------------|---------|---------|
| Auth.js (NextAuth) | v5 (beta.25+) | Authentication framework |
| bcryptjs | Latest | Password hashing |
| Prisma | 7.x | Database ORM (User model) |
| Next.js | 16.x | App Router API routes |

### Critical Architecture Compliance

**MUST FOLLOW - From Architecture Document:**

1. **File Structure Pattern:**
```
src/
├── app/
│   └── api/
│       └── auth/
│           └── [...nextauth]/
│               └── route.ts     # Auth API handlers
├── lib/
│   ├── auth.ts                  # Auth.js v5 configuration
│   ├── rate-limit.ts            # Rate limiting utility
│   └── prisma.ts                # (exists) Database client
└── middleware.ts                # (Story 3.3) Route protection
```

2. **Security Requirements (NFR-S from PRD):**
- NFR-S2: Password hashing with bcrypt
- NFR-S3: Session expiration 24 hours
- NFR-S5: JWT with HTTP-only cookies
- NFR-S7: Rate limiting 5 attempts/minute

3. **API Response Format (from Architecture):**
```typescript
// Success (via Auth.js callbacks)
{ user: { id, email, name }, expires: "..." }

// Error
{ error: "Invalid email or password" }
```

### Exact Implementation Code

**Step 1: Install Dependencies**
```bash
cd portfolio-le-huyen
npm install next-auth@beta bcryptjs
npm install -D @types/bcryptjs
```

**Step 2: Create Auth Configuration**

`src/lib/auth.ts`:
```typescript
import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import { compare } from "bcryptjs"
import { prisma } from "./prisma"

export const { auth, handlers, signIn, signOut } = NextAuth({
  providers: [
    Credentials({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null
        }

        const user = await prisma.user.findUnique({
          where: { email: credentials.email as string }
        })

        if (!user || !user.password) {
          return null
        }

        const isPasswordValid = await compare(
          credentials.password as string,
          user.password
        )

        if (!isPasswordValid) {
          return null
        }

        return {
          id: user.id,
          email: user.email,
          name: user.name,
        }
      }
    })
  ],
  session: {
    strategy: "jwt",
    maxAge: 24 * 60 * 60, // 24 hours
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id
      }
      return token
    },
    async session({ session, token }) {
      if (token && session.user) {
        session.user.id = token.id as string
      }
      return session
    }
  },
  pages: {
    signIn: '/login',
  },
})
```

**Step 3: Create API Route**

`src/app/api/auth/[...nextauth]/route.ts`:
```typescript
import { handlers } from "@/lib/auth"

export const { GET, POST } = handlers
```

**Step 4: Create Rate Limiter**

`src/lib/rate-limit.ts`:
```typescript
const rateLimitMap = new Map<string, { count: number; lastReset: number }>()

export function rateLimit(ip: string, limit: number = 5, windowMs: number = 60000): boolean {
  const now = Date.now()
  const record = rateLimitMap.get(ip)

  if (!record || now - record.lastReset > windowMs) {
    rateLimitMap.set(ip, { count: 1, lastReset: now })
    return true
  }

  if (record.count >= limit) {
    return false
  }

  record.count++
  return true
}
```

**Step 5: Environment Variables**

`.env.local` (add to existing):
```
# Auth.js
NEXTAUTH_SECRET=your-generated-secret-here
NEXTAUTH_URL=http://localhost:3000
```

Generate secret:
```bash
openssl rand -base64 32
```

**Step 6: Update Seed for Admin User**

`prisma/seed.ts` (update):
```typescript
import { PrismaClient } from '@prisma/client'
import { hash } from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  // Create admin user
  const hashedPassword = await hash('admin123', 10)

  await prisma.user.upsert({
    where: { email: 'admin@lehuyenportfolio.com' },
    update: {},
    create: {
      email: 'admin@lehuyenportfolio.com',
      password: hashedPassword,
      name: 'Le Huyen',
    },
  })

  console.log('Admin user created/updated')

  // ... existing seed data for About, Skills, etc.
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
```

### Latest Tech Information (Research 2025-12-08)

**Auth.js v5 Key Changes:**
- Configuration file moved to root/lib, exports `auth`, `signIn`, `signOut`, `handlers`
- Single `auth()` function for server-side session checks
- App Router: API route at `app/api/auth/[...nextauth]/route.ts`
- JWT strategy recommended for Edge compatibility
- Credentials provider requires custom `authorize` function

**Important Notes:**
- Auth.js v5 is still in beta but stable for production use
- Minimum Next.js version: 14.0
- TypeScript types improved significantly

**Sources:**
- [Auth.js Migrating to v5](https://authjs.dev/getting-started/migrating-to-v5)
- [Next.js Authentication Tutorial](https://nextjs.org/learn/dashboard-app/adding-authentication)
- [Auth.js Credentials Provider](https://authjs.dev/getting-started/providers/credentials)

### Previous Story Intelligence

**From Epic 1 Implementation:**
- Next.js 16.0.7 with Turbopack is in use
- Prisma 7.x with PostgreSQL configured
- User model already exists in `prisma/schema.prisma`
- shadcn/ui components available (button, input, card, dialog, sonner for toasts)
- ESLint + TypeScript strict mode enforced
- Jest testing configured

**Patterns Established:**
- Singleton Prisma client at `src/lib/prisma.ts`
- Utility functions at `src/lib/utils.ts`
- Components follow PascalCase naming
- Tests co-located in `src/__tests__/`

### Git Intelligence Summary

**Recent Commits:**
```
00b47c7 chore: Mark all Epic 1 stories as review
2e12b18 docs: Add Vercel deployment documentation
d7b6cff feat: Set up CI/CD pipeline with Jest testing
e975731 feat: Configure design tokens and dark theme
b943367 feat: Set up Prisma 7.x with PostgreSQL schema
```

**Relevant Files Created:**
- `portfolio-le-huyen/src/lib/prisma.ts` - Use this for DB queries
- `portfolio-le-huyen/prisma/schema.prisma` - User model defined
- `portfolio-le-huyen/prisma/seed.ts` - Update for admin user
- `portfolio-le-huyen/.env.example` - Add auth variables

### UX Design Context

**From UX Specification - Login Experience:**
- Dark theme matching public portfolio
- Login form: Email input, Password input (show/hide toggle), Sign In button
- Error states: Red border, clear error message
- Loading state: Spinner on submit button
- Centered card layout
- Accessible: Keyboard navigation, proper labels, ARIA

**Toast Notifications (using sonner):**
- Success: Emerald color, 3s auto-dismiss
- Error: Red color, manual dismiss

---

### Project Structure Notes

**Expected Structure After This Story:**
```
portfolio-le-huyen/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── auth/
│   │   │       └── [...nextauth]/
│   │   │           └── route.ts      # NEW: Auth API handlers
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── lib/
│   │   ├── auth.ts                   # NEW: Auth.js configuration
│   │   ├── rate-limit.ts             # NEW: Rate limiting utility
│   │   ├── prisma.ts                 # EXISTS
│   │   └── utils.ts                  # EXISTS
│   └── __tests__/
│       ├── example.test.tsx          # EXISTS
│       └── auth.test.ts              # NEW: Auth unit tests
├── prisma/
│   ├── schema.prisma                 # EXISTS (User model)
│   └── seed.ts                       # MODIFIED: Add admin user
├── .env.local                        # MODIFIED: Add auth secrets
└── .env.example                      # MODIFIED: Document auth vars
```

---

### References

- [Source: docs/architecture.md#Authentication & Security]
- [Source: docs/architecture.md#API & Communication Patterns]
- [Source: docs/prd.md#Session & Security FR42-FR44]
- [Source: docs/prd.md#Non-Functional Requirements NFR-S1-S7]
- [Source: docs/ux-design-specification.md#UX Consistency Patterns]
- [Source: docs/epics.md#Story 3.1: Auth.js Configuration & Login API]

---

## Dev Agent Record

### Context Reference
- Sprint Status: docs/sprint-artifacts/sprint-status.yaml
- Epic File: docs/epics.md#Epic 3: Admin Authentication & Access
- Architecture: docs/architecture.md#Authentication & Security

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
- [x] Commands are specific and tested
- [x] Dependencies identified (Epic 1 completed, Prisma User model exists)
- [x] Success criteria measurable
- [x] Security requirements addressed (rate limiting, bcrypt, JWT)

Post-development validation:
- [ ] All acceptance criteria met
- [ ] All tasks completed
- [ ] Code follows naming conventions
- [ ] No TypeScript errors
- [ ] Build successful
- [ ] Unit tests passing (>80% coverage)
- [ ] Committed to git

---

## Change Log

| Date | Change | Author |
|------|--------|--------|
| 2025-12-08 | Story created with comprehensive context from artifacts analysis | Claude Opus 4.5 |
