---
stepsCompleted: [0, 1, 2, 3]
inputDocuments:
  - docs/prd.md
  - docs/architecture.md
  - docs/ux-design-specification.md
workflowType: 'epics-and-stories'
lastStep: 3
status: 'complete'
project_name: 'Portfolio Lê Huyền'
user_name: 'Thaph'
date: '2025-12-07'
---

# Portfolio Lê Huyền - Epic Breakdown

**Author:** Thaph
**Date:** 2025-12-07
**Project Level:** MVP
**Target Scale:** Single-user portfolio with admin

---

## Overview

This document provides the complete epic and story breakdown for Portfolio Lê Huyền, decomposing the requirements from the [PRD](./prd.md) into implementable stories.

**Input Documents:**
- [PRD](./prd.md) - 47 Functional Requirements
- [Architecture](./architecture.md) - Technical decisions & patterns
- [UX Design](./ux-design-specification.md) - Design system & user journeys

---

## Functional Requirements Inventory

### Portfolio Presentation (Public) - FR1-FR10

| FR ID | Description | Priority |
|-------|-------------|----------|
| FR1 | Visitors can view hero section with profile photo, name, title, and tagline | Must |
| FR2 | Visitors can view About Me section with personal introduction | Must |
| FR3 | Visitors can view Skills section with categorized technical skills and tools | Must |
| FR4 | Visitors can view Experience section with work history timeline | Must |
| FR5 | Visitors can view Projects section with detailed project case studies | Must |
| FR6 | Visitors can view individual project details including description, technologies, and outcomes | Must |
| FR7 | Visitors can view Contact section with contact information and social links | Must |
| FR8 | Visitors can navigate between sections using navigation menu | Must |
| FR9 | Visitors can access portfolio from any device (mobile, tablet, desktop) | Must |
| FR10 | Visitors can click external links to GitHub repository | Must |

### Content Management (Admin) - FR11-FR20

| FR ID | Description | Priority |
|-------|-------------|----------|
| FR11 | Admin can log in to the admin dashboard with secure credentials | Must |
| FR12 | Admin can log out of the admin dashboard | Must |
| FR13 | Admin can view a dashboard showing all content sections | Must |
| FR14 | Admin can create new content entries in any section | Must |
| FR15 | Admin can read/view existing content entries | Must |
| FR16 | Admin can update existing content entries | Must |
| FR17 | Admin can delete content entries | Must |
| FR18 | Admin can preview content changes before publishing | Must |
| FR19 | Admin can publish content changes to make them live | Must |
| FR20 | Admin can access admin dashboard from mobile devices | Must |

### Media Management - FR21-FR24

| FR ID | Description | Priority |
|-------|-------------|----------|
| FR21 | Admin can upload images for profile photo | Must |
| FR22 | Admin can upload images for project screenshots | Must |
| FR23 | Admin can remove uploaded images | Must |
| FR24 | System can automatically optimize uploaded images for web | Must |

### Skills & Experience Management - FR25-FR28

| FR ID | Description | Priority |
|-------|-------------|----------|
| FR25 | Admin can add new skills with category and proficiency level | Must |
| FR26 | Admin can add new work experience entries | Must |
| FR27 | Admin can reorder skills display order | Should |
| FR28 | Admin can reorder work experience entries | Should |

### Project Portfolio Management - FR29-FR33

| FR ID | Description | Priority |
|-------|-------------|----------|
| FR29 | Admin can add new project entries with full details | Must |
| FR30 | Admin can add project images/screenshots | Must |
| FR31 | Admin can specify project links (GitHub, live demo) | Must |
| FR32 | Admin can mark projects as featured | Should |
| FR33 | Admin can reorder projects display order | Should |

### Contact & Social Links - FR34-FR38

| FR ID | Description | Priority |
|-------|-------------|----------|
| FR34 | Admin can update contact email address | Must |
| FR35 | Admin can update phone number | Must |
| FR36 | Admin can update social media links | Must |
| FR37 | Visitors can copy contact information to clipboard | Should |
| FR38 | Visitors can click social media links to open in new tab | Must |

### Testing & Quality Showcase - FR39-FR41

| FR ID | Description | Priority |
|-------|-------------|----------|
| FR39 | Repository can display test coverage badge on portfolio | Should |
| FR40 | Repository can link to test documentation from portfolio | Should |
| FR41 | Repository can display CI/CD pipeline status | Should |

### Session & Security - FR42-FR44

| FR ID | Description | Priority |
|-------|-------------|----------|
| FR42 | System can protect admin routes from unauthorized access | Must |
| FR43 | System can expire admin sessions after inactivity | Must |
| FR44 | System can securely store admin credentials | Must |

### Content Persistence - FR45-FR47

| FR ID | Description | Priority |
|-------|-------------|----------|
| FR45 | System can persist all content changes to database | Must |
| FR46 | System can retrieve content for display on portfolio | Must |
| FR47 | System can handle content versioning (optional - Phase 2) | Could |

---

## Epic Structure

### Epics Summary

| Epic | Title | User Value | FRs Covered | Stories |
|------|-------|------------|-------------|---------|
| 1 | Foundation & Infrastructure | Development team can deploy and iterate | Setup | 5 |
| 2 | Public Portfolio Experience | Recruiters can view complete portfolio | FR1-FR10, FR37-FR38, FR46 | 8 |
| 3 | Admin Authentication & Access | Admin can securely access dashboard | FR11-FR12, FR42-FR44 | 4 |
| 4 | Content Management System | Admin can manage all content | FR13-FR20, FR25-FR36, FR45 | 10 |
| 5 | Media & Quality Features | Portfolio showcases testing excellence | FR21-FR24, FR39-FR41 | 5 |

**Total:** 5 Epics, 32 Stories covering 47 FRs

---

### Epic Design Rationale

**User-Value First Approach:**

Each epic delivers something USERS can actually use:

1. **Epic 1** enables deployment pipeline - developers can iterate
2. **Epic 2** delivers complete public portfolio - recruiters can evaluate Lê Huyền
3. **Epic 3** provides secure access - admin can log in safely
4. **Epic 4** enables content management - admin can update portfolio
5. **Epic 5** adds trust signals - visitors see proof of testing skills

**Technical Context Integration:**

| Epic | Architecture Decisions Used |
|------|----------------------------|
| 1 | Next.js 14, Prisma 7, PostgreSQL, Vercel deployment |
| 2 | Server Components, shadcn/ui, Tailwind, SEO |
| 3 | Auth.js v5, JWT sessions, Middleware protection |
| 4 | TanStack Query, Server Actions, Zod validation |
| 5 | UploadThing, GitHub API integration |

**UX Patterns Incorporated:**

| Epic | UX Design Elements |
|------|-------------------|
| 1 | Design tokens, theme configuration |
| 2 | HeroSection, ProjectCard, SkillBadge, ContactCard components |
| 3 | Login form patterns, error feedback |
| 4 | Admin dashboard, form patterns, toast notifications |
| 5 | TestCoverageBadge, image optimization, loading states |

---

## Epic 1: Foundation & Infrastructure

**Goal:** Development team can deploy and iterate on the portfolio with a solid technical foundation.

**User Value:** Enables rapid development with automated deployments, type-safe database access, and consistent design tokens.

**Dependencies:** None (this is the foundation epic)

---

### Story 1.1: Project Initialization

As a developer,
I want to initialize the Next.js 14 project with TypeScript and Tailwind CSS,
So that I have a solid foundation to build the portfolio.

**Acceptance Criteria:**

**Given** I have Node.js 20+ installed
**When** I run the initialization commands
**Then** a new Next.js 14 project is created with:
- TypeScript strict mode enabled
- Tailwind CSS configured
- ESLint setup
- App Router (`/app` directory)
- `src/` directory structure
- `@/*` import alias

**And** shadcn/ui is initialized with:
- `components.json` configuration
- Core components installed (button, card, badge, input, dialog, toast, table, skeleton)
- CSS variables for theming

**Technical Notes:**
- Use commands from Architecture section 2 (Starter Template)
- `npx create-next-app@latest portfolio-le-huyen --typescript --tailwind --eslint --app --src-dir --turbopack --import-alias "@/*"`
- `npx shadcn@latest init` then add components
- Verify Turbopack works in development

**Prerequisites:** None

---

### Story 1.2: Database Schema Setup

As a developer,
I want to set up Prisma with PostgreSQL and define the data models,
So that I have type-safe database access for all portfolio content.

**Acceptance Criteria:**

**Given** the project is initialized (Story 1.1)
**When** I set up Prisma
**Then** the following models are created in `prisma/schema.prisma`:

```prisma
model About {
  id          String   @id @default(cuid())
  content     String   @db.Text
  updatedAt   DateTime @updatedAt
}

model Skill {
  id          String   @id @default(cuid())
  name        String
  category    String
  proficiency Int      @default(80)
  order       Int      @default(0)
  createdAt   DateTime @default(now())
}

model Experience {
  id          String   @id @default(cuid())
  company     String
  role        String
  startDate   DateTime
  endDate     DateTime?
  description String   @db.Text
  order       Int      @default(0)
  createdAt   DateTime @default(now())
}

model Project {
  id          String   @id @default(cuid())
  title       String
  description String   @db.Text
  technologies String[]
  outcomes    String?
  githubUrl   String?
  liveUrl     String?
  imageUrl    String?
  featured    Boolean  @default(false)
  order       Int      @default(0)
  createdAt   DateTime @default(now())
}

model Contact {
  id          String   @id @default(cuid())
  email       String
  phone       String?
  linkedin    String?
  github      String?
  twitter     String?
  updatedAt   DateTime @updatedAt
}

model User {
  id          String   @id @default(cuid())
  email       String   @unique
  password    String
  name        String?
  createdAt   DateTime @default(now())
}
```

**And** `src/lib/prisma.ts` singleton client is created
**And** initial migration is generated and applied
**And** seed file `prisma/seed.ts` creates sample data

**Technical Notes:**
- Use Prisma 7.0.0 (Architecture section 3.1)
- PostgreSQL connection via `DATABASE_URL` env var
- Use Neon or local Docker for development
- Seed data should include realistic sample content for Lê Huyền

**Prerequisites:** Story 1.1

---

### Story 1.3: Design Tokens & Theme Configuration

As a developer,
I want to configure design tokens and the dark theme,
So that the portfolio has consistent styling matching the UX specification.

**Acceptance Criteria:**

**Given** shadcn/ui is initialized (Story 1.1)
**When** I configure the theme
**Then** `tailwind.config.ts` includes:

- Custom colors matching UX Design:
  - Background: `#0f172a` (slate-900)
  - Surface: `#1e293b` (slate-800)
  - Primary: `#06b6d4` (cyan-500)
  - Accent: `#10b981` (emerald-500)
  - Text Primary: `#e2e8f0` (slate-200)
  - Text Muted: `#64748b` (slate-500)
  - Border: `#334155` (slate-700)

- Typography: Inter (sans) + JetBrains Mono (mono)
- Spacing scale: 4px base unit
- Border radius: sm(4px), md(8px), lg(12px)

**And** `src/app/globals.css` sets dark theme as default
**And** CSS variables are configured for shadcn/ui theming
**And** fonts are loaded via next/font

**Technical Notes:**
- Reference UX Design section "Visual Design Foundation"
- Use CSS variables format: `--background`, `--foreground`, `--primary`, etc.
- Ensure 4.5:1 contrast ratio for accessibility (WCAG AA)

**Prerequisites:** Story 1.1

---

### Story 1.4: CI/CD Pipeline Setup

As a developer,
I want automated testing and linting on pull requests,
So that code quality is maintained throughout development.

**Acceptance Criteria:**

**Given** the project has tests configured
**When** a pull request is opened
**Then** GitHub Actions runs:
- TypeScript type checking (`tsc --noEmit`)
- ESLint linting
- Unit tests with Jest
- Build verification (`next build`)

**And** the workflow file is at `.github/workflows/ci.yml`
**And** PR cannot be merged if checks fail
**And** test coverage report is generated

**Technical Notes:**
- Use Node.js 20 in CI
- Cache npm dependencies for faster builds
- Reference Architecture section "CI/CD"

**Prerequisites:** Story 1.1

---

### Story 1.5: Vercel Deployment Configuration

As a developer,
I want the portfolio to auto-deploy to Vercel on push to main,
So that changes are live immediately after merge.

**Acceptance Criteria:**

**Given** the project is connected to Vercel
**When** I push to the `main` branch
**Then** Vercel automatically deploys to production

**And** preview deployments are created for PRs
**And** environment variables are configured:
- `DATABASE_URL` - PostgreSQL connection string
- `NEXTAUTH_SECRET` - Auth.js secret
- `NEXTAUTH_URL` - Production URL
- `UPLOADTHING_SECRET` - UploadThing API key
- `UPLOADTHING_APP_ID` - UploadThing app ID

**And** `.env.example` documents all required variables
**And** Vercel Postgres or Neon database is provisioned

**Technical Notes:**
- Use Vercel's automatic Next.js detection
- Configure preview branch database (separate from production)
- Set up custom domain if available

**Prerequisites:** Story 1.1, Story 1.2

---

### Epic 1 Summary

| Story | Title | FRs | Status |
|-------|-------|-----|--------|
| 1.1 | Project Initialization | Setup | Pending |
| 1.2 | Database Schema Setup | Setup | Pending |
| 1.3 | Design Tokens & Theme | Setup | Pending |
| 1.4 | CI/CD Pipeline Setup | Setup | Pending |
| 1.5 | Vercel Deployment | Setup | Pending |

**Architecture Sections Used:** 2 (Starter Template), 3.1 (Data Architecture), 3.5 (Infrastructure)

**UX Design Sections Used:** Visual Design Foundation (colors, typography, spacing)

---

## Epic 2: Public Portfolio Experience

**Goal:** Recruiters can view the complete portfolio and evaluate Lê Huyền within 2 minutes.

**User Value:** HR và Technical Recruiters có thể scan portfolio, xem skills/projects, và liên hệ dễ dàng.

**Dependencies:** Epic 1 (Foundation & Infrastructure)

**FRs Covered:** FR1-FR10, FR37-FR38, FR46

---

### Story 2.1: Navigation & Layout Structure

As a visitor,
I want to navigate between portfolio sections using a sticky navigation bar,
So that I can quickly jump to any section I'm interested in.

**Acceptance Criteria:**

**Given** I am viewing the portfolio
**When** the page loads
**Then** I see a sticky navigation bar at the top with:
- Logo/Name on the left
- Section links: About, Skills, Experience, Projects, Contact
- Mobile: hamburger menu that opens a Sheet component

**And** clicking a nav link smoothly scrolls to that section
**And** the current section is highlighted in the nav (active state)
**And** nav has glassmorphism effect (blur backdrop)

**Technical Notes:**
- Use Server Component for Navbar (`src/components/portfolio/Navbar.tsx`)
- Implement smooth scroll with `scroll-behavior: smooth`
- Use Intersection Observer for active section detection
- Mobile Sheet from shadcn/ui for hamburger menu
- Reference UX Design "Navigation Patterns"

**Prerequisites:** Story 1.1, Story 1.3

**FRs:** FR8, FR9

---

### Story 2.2: Hero Section with Trust Signals

As a recruiter,
I want to see Lê Huyền's key information immediately when I land on the portfolio,
So that I can understand who she is within 30 seconds.

**Acceptance Criteria:**

**Given** I visit the portfolio homepage
**When** the page loads
**Then** I see the Hero section with:
- Professional profile photo (circular, bordered)
- Name: "Lê Huyền"
- Title: "Senior Tester"
- Tagline: "5+ năm kinh nghiệm | Automation & Manual Testing"
- Trust badges: Test Coverage Badge, GitHub link
- Primary CTA button: "Contact Me"

**And** the layout is:
- Desktop: Photo left, text + badges right
- Mobile: Stacked vertically, centered

**And** all elements load within 1.5 seconds (LCP)
**And** photo has blur placeholder while loading

**Technical Notes:**
- Server Component: `src/components/portfolio/HeroSection.tsx`
- Use Next.js Image component with priority loading
- TestCoverageBadge component shows live % (green/amber/red)
- Reference UX Design "Hero Layout" and "Design Direction"

**Prerequisites:** Story 1.3, Story 2.1

**FRs:** FR1, FR10, FR46

---

### Story 2.3: About Me Section

As a recruiter,
I want to read a personal introduction about Lê Huyền,
So that I can understand her background and personality.

**Acceptance Criteria:**

**Given** I am viewing the portfolio
**When** I navigate to or scroll to the About section
**Then** I see:
- Section heading: "About Me"
- Personal introduction text (rich formatted)
- Optional: Key highlights in card format

**And** content is fetched from database via Prisma
**And** section has proper semantic HTML (article, h2)

**Technical Notes:**
- Server Component: `src/components/portfolio/AboutSection.tsx`
- Fetch data via Prisma in Server Component
- Support markdown/rich text rendering
- Reference Architecture "Data Flow" for Server Components

**Prerequisites:** Story 1.2, Story 2.1

**FRs:** FR2, FR46

---

### Story 2.4: Skills & Tools Section

As a technical recruiter,
I want to see Lê Huyền's technical skills categorized and with proficiency levels,
So that I can quickly assess if her skillset matches our requirements.

**Acceptance Criteria:**

**Given** I am viewing the Skills section
**When** the section loads
**Then** I see skills grouped by category:
- Testing Tools: Playwright, Selenium, Postman, JMeter
- Languages: JavaScript, TypeScript, Python
- Frameworks: Jest, Cypress, pytest
- Other: Git, CI/CD, Agile

**And** each skill shows:
- Icon (if available)
- Name
- Proficiency level (progress bar or percentage)

**And** skills are displayed in a responsive grid:
- Desktop: 4 columns
- Tablet: 2 columns
- Mobile: 1 column

**Technical Notes:**
- Server Component: `src/components/portfolio/SkillsSection.tsx`
- SkillBadge component: `src/components/portfolio/SkillBadge.tsx`
- Fetch from Skill model, ordered by `order` field
- Use Badge component from shadcn/ui with custom styling

**Prerequisites:** Story 1.2, Story 2.1

**FRs:** FR3, FR46

---

### Story 2.5: Experience Timeline Section

As a recruiter,
I want to see Lê Huyền's work history in a timeline format,
So that I can understand her career progression.

**Acceptance Criteria:**

**Given** I am viewing the Experience section
**When** the section loads
**Then** I see work experience entries in timeline format:
- Company name and logo (if available)
- Role/Position
- Date range (Start - End or "Present")
- Description of responsibilities and achievements

**And** timeline is ordered by date (most recent first)
**And** layout is:
- Desktop: Alternating left/right timeline
- Mobile: Single column with left border

**Technical Notes:**
- Server Component: `src/components/portfolio/ExperienceSection.tsx`
- Custom TimelineItem component for each entry
- Fetch from Experience model, ordered by `startDate DESC`
- Use Card component for each experience entry

**Prerequisites:** Story 1.2, Story 2.1

**FRs:** FR4, FR46

---

### Story 2.6: Projects Showcase Section

As a recruiter,
I want to see Lê Huyền's notable projects with details,
So that I can evaluate her real-world experience.

**Acceptance Criteria:**

**Given** I am viewing the Projects section
**When** the section loads
**Then** I see project cards in a grid:
- Project image/screenshot
- Project title
- Short description
- Technology badges
- Outcome metrics (e.g., "Reduced bugs by 40%")
- Links: GitHub, Live Demo (if available)

**And** clicking a card opens a modal with full project details
**And** featured projects are highlighted/shown first
**And** grid layout:
- Desktop: 3 columns
- Tablet: 2 columns
- Mobile: 1 column

**Technical Notes:**
- Server Component: `src/components/portfolio/ProjectsSection.tsx`
- ProjectCard component: `src/components/portfolio/ProjectCard.tsx`
- Use Dialog component from shadcn/ui for project details modal
- Fetch from Project model, ordered by `featured DESC, order ASC`

**Prerequisites:** Story 1.2, Story 2.1

**FRs:** FR5, FR6, FR10, FR46

---

### Story 2.7: Contact Section with Copy Functionality

As a recruiter,
I want to easily access Lê Huyền's contact information and social links,
So that I can reach out for an interview opportunity.

**Acceptance Criteria:**

**Given** I am viewing the Contact section
**When** the section loads
**Then** I see:
- Email address with copy button
- Phone number with copy button
- Social media links: LinkedIn, GitHub, Twitter (open in new tab)
- Optional: Contact form

**And** clicking copy button:
- Copies the value to clipboard
- Shows toast notification: "Copied to clipboard!"

**And** social links have recognizable icons
**And** links open in new tab (`target="_blank" rel="noopener"`)

**Technical Notes:**
- Server Component: `src/components/portfolio/ContactSection.tsx`
- ContactCard component with copy functionality
- Use navigator.clipboard API for copy
- Toast notification from shadcn/ui
- Fetch from Contact model

**Prerequisites:** Story 1.2, Story 2.1

**FRs:** FR7, FR37, FR38, FR46

---

### Story 2.8: Responsive Design & SEO

As a recruiter viewing on mobile,
I want the portfolio to be fully functional and beautiful on my device,
So that I can evaluate the candidate while commuting.

**Acceptance Criteria:**

**Given** I am viewing the portfolio on any device
**When** I interact with all sections
**Then** the portfolio is fully responsive:
- Mobile (320-767px): Single column, stacked layout
- Tablet (768-1023px): 2-column grids, side-by-side hero
- Desktop (1024px+): Full layout with hover effects

**And** touch targets are minimum 44x44px on mobile
**And** no horizontal scrolling on any breakpoint
**And** images are optimized and lazy-loaded

**And** SEO is implemented:
- Meta title: "Lê Huyền | Senior Tester Portfolio"
- Meta description: Professional summary
- Open Graph tags for social sharing
- JSON-LD structured data (Person schema)
- Sitemap.xml generated

**Technical Notes:**
- Tailwind responsive classes: `sm:`, `md:`, `lg:`, `xl:`
- Use Next.js Metadata API for SEO
- Generate sitemap via next-sitemap or manual
- Test with Chrome DevTools device mode

**Prerequisites:** All Story 2.x stories

**FRs:** FR9

---

### Epic 2 Summary

| Story | Title | FRs | Status |
|-------|-------|-----|--------|
| 2.1 | Navigation & Layout Structure | FR8, FR9 | Pending |
| 2.2 | Hero Section with Trust Signals | FR1, FR10, FR46 | Pending |
| 2.3 | About Me Section | FR2, FR46 | Pending |
| 2.4 | Skills & Tools Section | FR3, FR46 | Pending |
| 2.5 | Experience Timeline Section | FR4, FR46 | Pending |
| 2.6 | Projects Showcase Section | FR5, FR6, FR10, FR46 | Pending |
| 2.7 | Contact Section with Copy | FR7, FR37, FR38, FR46 | Pending |
| 2.8 | Responsive Design & SEO | FR9 | Pending |

**Architecture Sections Used:** Server Components, Prisma data fetching, SEO

**UX Design Sections Used:** HeroSection, ProjectCard, SkillBadge, ContactCard, Navigation Patterns, Responsive Strategy

---

## Epic 3: Admin Authentication & Access

**Goal:** Admin (Lê Huyền) can securely log in and access the dashboard to manage portfolio content.

**User Value:** Single admin user có thể đăng nhập an toàn, với session management và protected routes.

**Dependencies:** Epic 1 (Foundation & Infrastructure)

**FRs Covered:** FR11, FR12, FR42, FR43, FR44

---

### Story 3.1: Auth.js Configuration & Login API

As an admin,
I want to log in with my email and password,
So that I can access the admin dashboard securely.

**Acceptance Criteria:**

**Given** I am on the login page
**When** I enter valid credentials (email + password)
**Then** I am authenticated and redirected to `/admin`

**And** Auth.js v5 is configured with:
- Credentials provider for email/password
- JWT strategy with HTTP-only cookies
- Session callback returns user info
- 24-hour session expiration

**And** invalid credentials show error message:
- "Invalid email or password"

**And** rate limiting prevents brute force:
- 5 attempts per minute per IP
- Lockout message after limit reached

**Technical Notes:**
- Configure in `src/lib/auth.ts` using Auth.js v5
- Use `src/app/api/auth/[...nextauth]/route.ts` for API routes
- Password verification with bcrypt
- Reference Architecture section 3.2 (Authentication & Security)

**Prerequisites:** Story 1.1, Story 1.2

**FRs:** FR11, FR44

---

### Story 3.2: Login Page UI

As an admin,
I want a clean, professional login page,
So that I feel confident entering my credentials.

**Acceptance Criteria:**

**Given** I navigate to `/login`
**When** the page loads
**Then** I see a centered login form with:
- Portfolio logo/name at top
- Email input field with label
- Password input field with label and show/hide toggle
- "Sign In" button (primary style)
- Error message area (hidden by default)

**And** form validation shows:
- Email format validation on blur
- Required field indicators
- Clear error states with red border

**And** loading state shows spinner on submit button
**And** form is accessible (keyboard navigation, labels, ARIA)
**And** page matches dark theme from UX Design

**Technical Notes:**
- Create `src/app/login/page.tsx`
- Use shadcn/ui components: Input, Button, Card
- React Hook Form + Zod for validation
- Reference UX Design "Login form patterns"

**Prerequisites:** Story 1.3, Story 3.1

**FRs:** FR11

---

### Story 3.3: Route Protection Middleware

As a system,
I want to protect admin routes from unauthorized access,
So that only authenticated users can access the dashboard.

**Acceptance Criteria:**

**Given** a user tries to access `/admin/*` routes
**When** they are not authenticated
**Then** they are redirected to `/login`

**And** middleware checks:
- Valid JWT token in cookie
- Token not expired
- User exists in database

**And** after successful login, user is redirected to originally requested URL
**And** public routes (`/`, `/api/auth/*`) are not protected

**Technical Notes:**
- Create `src/middleware.ts` using Next.js middleware
- Use Auth.js `auth()` helper for session check
- Configure matcher for `/admin/:path*` routes
- Reference Architecture section 3.2 (Security Implementation)

**Prerequisites:** Story 3.1

**FRs:** FR42

---

### Story 3.4: Logout & Session Management

As an admin,
I want to log out and have my session expire after inactivity,
So that my account remains secure.

**Acceptance Criteria:**

**Given** I am logged in to the admin dashboard
**When** I click the "Logout" button
**Then** my session is terminated
**And** I am redirected to `/login`
**And** JWT cookie is cleared

**And** session expires automatically after 24 hours of inactivity
**And** expired session redirects to login with message: "Session expired, please log in again"

**And** logout button is visible in:
- Admin sidebar (desktop)
- Admin header (mobile)

**Technical Notes:**
- Use `signOut()` from Auth.js
- Configure session maxAge in auth config
- Add logout button to AdminSidebar component
- Reference Architecture session management

**Prerequisites:** Story 3.1, Story 3.3

**FRs:** FR12, FR43

---

### Epic 3 Summary

| Story | Title | FRs | Status |
|-------|-------|-----|--------|
| 3.1 | Auth.js Configuration & Login API | FR11, FR44 | Pending |
| 3.2 | Login Page UI | FR11 | Pending |
| 3.3 | Route Protection Middleware | FR42 | Pending |
| 3.4 | Logout & Session Management | FR12, FR43 | Pending |

**Architecture Sections Used:** 3.2 (Authentication & Security), Middleware, JWT Sessions

**UX Design Sections Used:** Login form patterns, Error feedback, Button hierarchy

---

## Epic 4: Content Management System

**Goal:** Admin can manage all portfolio content through an intuitive dashboard with CRUD operations.

**User Value:** Lê Huyền có thể tự cập nhật portfolio content (About, Skills, Experience, Projects, Contact) mà không cần developer hỗ trợ.

**Dependencies:** Epic 1 (Foundation), Epic 3 (Authentication)

**FRs Covered:** FR13-FR20, FR25-FR36, FR45

---

### Story 4.1: Admin Dashboard Layout & Navigation

As an admin,
I want a clear dashboard layout showing all content sections,
So that I can easily navigate to manage any part of my portfolio.

**Acceptance Criteria:**

**Given** I am logged in to the admin dashboard
**When** I visit `/admin`
**Then** I see a dashboard with:
- Sidebar navigation with links to: About, Skills, Experience, Projects, Contact
- Main content area showing overview/stats
- Mobile: collapsible sidebar or bottom navigation

**And** active section is highlighted in sidebar
**And** each section shows item count (e.g., "Skills (12)")
**And** responsive layout works on mobile (FR20)

**Technical Notes:**
- Create `src/app/admin/layout.tsx` with AdminSidebar
- Use Sheet component for mobile sidebar
- TanStack Query for fetching counts
- Reference Architecture "Admin → API" data flow

**Prerequisites:** Story 3.3, Story 3.4

**FRs:** FR13, FR20

---

### Story 4.2: About Section Management

As an admin,
I want to edit my About Me content,
So that I can update my personal introduction.

**Acceptance Criteria:**

**Given** I am on the About management page (`/admin/about`)
**When** I view the page
**Then** I see the current About content in an editable form

**And** I can edit the content using a rich text editor
**And** clicking "Preview" shows how it will look on the portfolio
**And** clicking "Save" persists changes to database
**And** success toast: "About section updated successfully"

**Technical Notes:**
- Create `src/app/admin/about/page.tsx`
- API: `PUT /api/admin/about`
- Use TanStack Query mutation with optimistic update
- Simple textarea or basic rich text (no heavy editor)
- Zod schema: `src/schemas/about.ts`

**Prerequisites:** Story 4.1

**FRs:** FR14, FR15, FR16, FR18, FR19, FR45

---

### Story 4.3: Skills CRUD Management

As an admin,
I want to add, edit, and delete skills,
So that I can keep my skillset up to date.

**Acceptance Criteria:**

**Given** I am on the Skills management page (`/admin/skills`)
**When** I view the page
**Then** I see a table/list of all skills with columns:
- Name, Category, Proficiency, Actions (Edit/Delete)

**And** I can add a new skill:
- Click "Add Skill" button
- Fill form: Name, Category (dropdown), Proficiency (slider 0-100)
- Click "Save" → skill added to list
- Toast: "Skill added successfully"

**And** I can edit existing skills:
- Click Edit button → form pre-filled
- Update fields and save

**And** I can delete skills:
- Click Delete → confirmation dialog
- Confirm → skill removed
- Toast: "Skill deleted"

**And** I can reorder skills via drag-and-drop (FR27)

**Technical Notes:**
- Create `src/app/admin/skills/page.tsx`
- API: `GET/POST /api/admin/skills`, `PUT/DELETE /api/admin/skills/[id]`
- Use DataTable component with actions
- TanStack Query for data fetching
- Zod schema: `src/schemas/skill.ts`
- Optional: dnd-kit for drag-and-drop reorder

**Prerequisites:** Story 4.1

**FRs:** FR14, FR15, FR16, FR17, FR25, FR27, FR45

---

### Story 4.4: Experience CRUD Management

As an admin,
I want to add, edit, and delete work experience entries,
So that I can update my career history.

**Acceptance Criteria:**

**Given** I am on the Experience management page (`/admin/experience`)
**When** I view the page
**Then** I see a list of experience entries with:
- Company, Role, Date Range, Actions

**And** I can add new experience:
- Form: Company, Role, Start Date, End Date (optional), Description
- Rich text for description
- Save → added to list

**And** I can edit existing entries
**And** I can delete entries (with confirmation)
**And** I can reorder entries (FR28)

**Technical Notes:**
- Create `src/app/admin/experience/page.tsx`
- API: `GET/POST /api/admin/experience`, `PUT/DELETE /api/admin/experience/[id]`
- Date picker component from shadcn/ui
- Zod schema: `src/schemas/experience.ts`

**Prerequisites:** Story 4.1

**FRs:** FR14, FR15, FR16, FR17, FR26, FR28, FR45

---

### Story 4.5: Projects CRUD Management

As an admin,
I want to add, edit, and delete project entries,
So that I can showcase my best work.

**Acceptance Criteria:**

**Given** I am on the Projects management page (`/admin/projects`)
**When** I view the page
**Then** I see a grid/table of projects with:
- Title, Technologies, Featured status, Actions

**And** I can add new project:
- Form: Title, Description, Technologies (multi-select/tags), Outcomes
- GitHub URL, Live URL (optional)
- Featured checkbox (FR32)
- Save → added to list

**And** I can edit existing projects
**And** I can delete projects (with confirmation)
**And** I can reorder projects (FR33)
**And** I can mark projects as featured

**Technical Notes:**
- Create `src/app/admin/projects/page.tsx`
- Create `src/app/admin/projects/new/page.tsx` for create form
- Create `src/app/admin/projects/[id]/page.tsx` for edit
- API: full CRUD at `/api/admin/projects`
- Zod schema: `src/schemas/project.ts`

**Prerequisites:** Story 4.1

**FRs:** FR14, FR15, FR16, FR17, FR29, FR31, FR32, FR33, FR45

---

### Story 4.6: Contact Information Management

As an admin,
I want to update my contact information and social links,
So that recruiters can reach me through current channels.

**Acceptance Criteria:**

**Given** I am on the Contact management page (`/admin/contact`)
**When** I view the page
**Then** I see current contact info in editable form:
- Email (required)
- Phone (optional)
- LinkedIn URL
- GitHub URL
- Twitter URL

**And** form validates URLs format
**And** clicking "Save" updates contact info
**And** success toast confirms update

**Technical Notes:**
- Create `src/app/admin/contact/page.tsx`
- API: `GET/PUT /api/admin/contact`
- URL validation with Zod
- Zod schema: `src/schemas/contact.ts`

**Prerequisites:** Story 4.1

**FRs:** FR14, FR15, FR16, FR34, FR35, FR36, FR45

---

### Story 4.7: Preview Before Publish

As an admin,
I want to preview my changes before they go live,
So that I can verify everything looks correct.

**Acceptance Criteria:**

**Given** I am editing any content section
**When** I click "Preview"
**Then** a modal/drawer shows how the content will appear on the public portfolio

**And** preview matches the actual public styling
**And** I can close preview and continue editing
**And** I can publish directly from preview

**Technical Notes:**
- Create reusable Preview component
- Render public portfolio components in preview mode
- Use Dialog/Sheet for preview modal
- Reference UX Design components for accurate preview

**Prerequisites:** Story 4.2, Story 4.3, Story 4.4, Story 4.5, Story 4.6

**FRs:** FR18

---

### Story 4.8: Mobile Admin Experience

As an admin on mobile,
I want the admin dashboard to work smoothly on my phone,
So that I can make quick updates from anywhere.

**Acceptance Criteria:**

**Given** I am accessing admin on a mobile device
**When** I navigate and edit content
**Then** all forms are touch-friendly (44px min targets)
**And** sidebar is collapsible (hamburger menu)
**And** tables are horizontally scrollable or card-based on mobile
**And** save/cancel buttons are easily reachable
**And** form inputs are properly sized for mobile keyboards

**Technical Notes:**
- Responsive Tailwind classes throughout admin
- Test on actual mobile devices
- Reference UX Design "Mobile Admin" patterns

**Prerequisites:** All Story 4.x stories

**FRs:** FR20

---

### Epic 4 Summary

| Story | Title | FRs | Status |
|-------|-------|-----|--------|
| 4.1 | Admin Dashboard Layout | FR13, FR20 | Pending |
| 4.2 | About Section Management | FR14-16, FR18-19, FR45 | Pending |
| 4.3 | Skills CRUD Management | FR14-17, FR25, FR27, FR45 | Pending |
| 4.4 | Experience CRUD Management | FR14-17, FR26, FR28, FR45 | Pending |
| 4.5 | Projects CRUD Management | FR14-17, FR29, FR31-33, FR45 | Pending |
| 4.6 | Contact Information Management | FR14-16, FR34-36, FR45 | Pending |
| 4.7 | Preview Before Publish | FR18 | Pending |
| 4.8 | Mobile Admin Experience | FR20 | Pending |

**Architecture Sections Used:** TanStack Query, Server Actions, Zod validation, API Routes

**UX Design Sections Used:** Admin dashboard, Form patterns, Toast notifications, Button hierarchy

---

## Epic 5: Media & Quality Features

**Goal:** Portfolio showcases testing excellence with live badges and professional image management.

**User Value:** Recruiters thấy proof of testing skills (coverage badge, CI status), Admin có thể upload và quản lý images cho profile và projects.

**Dependencies:** Epic 1 (Foundation), Epic 3 (Authentication), Epic 4 (Content Management)

**FRs Covered:** FR21-FR24, FR39-FR41

---

### Story 5.1: Image Upload Component

As an admin,
I want to upload images for my profile photo and project screenshots,
So that my portfolio has professional visuals.

**Acceptance Criteria:**

**Given** I am editing profile or project content
**When** I click the image upload area
**Then** I can:
- Select an image from my device
- See upload progress indicator
- Preview the uploaded image

**And** supported formats: JPG, PNG, WebP
**And** max file size: 5MB
**And** images are automatically optimized for web

**And** error handling shows:
- "File too large" for >5MB files
- "Invalid format" for unsupported types
- "Upload failed" with retry option

**Technical Notes:**
- Create `src/components/admin/ImageUpload.tsx`
- Use UploadThing for file uploads
- Configure at `src/app/api/uploadthing/core.ts`
- Show progress with shadcn/ui Progress component
- Reference Architecture "Upload" data flow

**Prerequisites:** Story 4.1

**FRs:** FR21, FR22

---

### Story 5.2: Image Management & Deletion

As an admin,
I want to remove uploaded images,
So that I can update or replace visuals.

**Acceptance Criteria:**

**Given** I have an uploaded image on a profile or project
**When** I click the delete/remove button
**Then** a confirmation dialog appears: "Are you sure you want to remove this image?"

**And** confirming deletion:
- Removes image from cloud storage
- Updates the record in database (sets imageUrl to null)
- Shows success toast

**And** the upload area returns to empty state ready for new upload

**Technical Notes:**
- Add delete endpoint to UploadThing config
- Use DeleteConfirmDialog component
- Clean up both UploadThing and database references

**Prerequisites:** Story 5.1

**FRs:** FR23

---

### Story 5.3: Automatic Image Optimization

As a system,
I want to automatically optimize uploaded images,
So that the portfolio loads fast while maintaining visual quality.

**Acceptance Criteria:**

**Given** an image is uploaded
**When** the upload completes
**Then** the system:
- Resizes large images to max 1920px width
- Converts to WebP format for web delivery
- Generates blur placeholder hash
- Stores optimized version in cloud storage

**And** original aspect ratio is preserved
**And** profile photos are cropped to square (optional)

**Technical Notes:**
- UploadThing handles basic optimization
- Use Next.js Image component for display (automatic WebP, lazy loading)
- Store blur hash in database for placeholder

**Prerequisites:** Story 5.1

**FRs:** FR24

---

### Story 5.4: Test Coverage Badge Display

As a recruiter,
I want to see the test coverage percentage on the portfolio,
So that I can verify Lê Huyền's commitment to quality.

**Acceptance Criteria:**

**Given** I am viewing the portfolio hero section
**When** the page loads
**Then** I see a TestCoverageBadge showing:
- Current coverage percentage (e.g., "85%")
- Color indicator: Green (≥80%), Amber (60-79%), Red (<60%)
- "Test Coverage" label

**And** clicking the badge optionally links to test documentation
**And** badge updates when coverage changes in CI

**Technical Notes:**
- Create `src/components/portfolio/TestCoverageBadge.tsx`
- Fetch coverage from:
  - Option A: GitHub API (coverage badge from CI)
  - Option B: Static value in database/env (simpler MVP)
- Use Badge component with custom colors
- Reference UX Design "Trust Signals"

**Prerequisites:** Story 2.2

**FRs:** FR39, FR40

---

### Story 5.5: CI/CD Status & Documentation Links

As a technical recruiter,
I want to see CI/CD status and link to test documentation,
So that I can evaluate the codebase quality.

**Acceptance Criteria:**

**Given** I am viewing the portfolio
**When** I look at the hero section or footer
**Then** I see:
- CI/CD status badge (passing/failing) linked to GitHub Actions
- Link to repository with test documentation

**And** clicking status badge opens GitHub Actions page
**And** clicking documentation link opens README/docs section

**Technical Notes:**
- Use GitHub shields.io badges for CI status
- Add link to GitHub repo `/actions` page
- Include link to `/blob/main/docs/testing.md` or similar
- Can be static links or dynamic via GitHub API

**Prerequisites:** Story 1.4, Story 2.2

**FRs:** FR40, FR41

---

### Epic 5 Summary

| Story | Title | FRs | Status |
|-------|-------|-----|--------|
| 5.1 | Image Upload Component | FR21, FR22 | Pending |
| 5.2 | Image Management & Deletion | FR23 | Pending |
| 5.3 | Automatic Image Optimization | FR24 | Pending |
| 5.4 | Test Coverage Badge Display | FR39, FR40 | Pending |
| 5.5 | CI/CD Status & Documentation Links | FR40, FR41 | Pending |

**Architecture Sections Used:** UploadThing, Next.js Image optimization, GitHub API/Shields.io

**UX Design Sections Used:** TestCoverageBadge, Loading states, Image placeholders

---

## FR Coverage Matrix

### Complete FR to Story Mapping

| FR | Description | Epic | Story | Status |
|----|-------------|------|-------|--------|
| FR1 | Hero section | 2 | 2.2 | Pending |
| FR2 | About Me section | 2 | 2.3 | Pending |
| FR3 | Skills section | 2 | 2.4 | Pending |
| FR4 | Experience section | 2 | 2.5 | Pending |
| FR5 | Projects section | 2 | 2.6 | Pending |
| FR6 | Individual project details | 2 | 2.6 | Pending |
| FR7 | Contact section | 2 | 2.7 | Pending |
| FR8 | Navigation menu | 2 | 2.1 | Pending |
| FR9 | Responsive design | 2 | 2.1, 2.8 | Pending |
| FR10 | GitHub external links | 2 | 2.2, 2.6 | Pending |
| FR11 | Admin login | 3 | 3.1, 3.2 | Pending |
| FR12 | Admin logout | 3 | 3.4 | Pending |
| FR13 | Dashboard overview | 4 | 4.1 | Pending |
| FR14 | Create content | 4 | 4.2-4.6 | Pending |
| FR15 | Read content | 4 | 4.2-4.6 | Pending |
| FR16 | Update content | 4 | 4.2-4.6 | Pending |
| FR17 | Delete content | 4 | 4.3-4.5 | Pending |
| FR18 | Preview changes | 4 | 4.2, 4.7 | Pending |
| FR19 | Publish changes | 4 | 4.2 | Pending |
| FR20 | Mobile admin | 4 | 4.1, 4.8 | Pending |
| FR21 | Upload profile photo | 5 | 5.1 | Pending |
| FR22 | Upload project images | 5 | 5.1 | Pending |
| FR23 | Remove images | 5 | 5.2 | Pending |
| FR24 | Auto-optimize images | 5 | 5.3 | Pending |
| FR25 | Add skills | 4 | 4.3 | Pending |
| FR26 | Add experience | 4 | 4.4 | Pending |
| FR27 | Reorder skills | 4 | 4.3 | Pending |
| FR28 | Reorder experience | 4 | 4.4 | Pending |
| FR29 | Add projects | 4 | 4.5 | Pending |
| FR30 | Add project images | 5 | 5.1 | Pending |
| FR31 | Project links | 4 | 4.5 | Pending |
| FR32 | Featured projects | 4 | 4.5 | Pending |
| FR33 | Reorder projects | 4 | 4.5 | Pending |
| FR34 | Update email | 4 | 4.6 | Pending |
| FR35 | Update phone | 4 | 4.6 | Pending |
| FR36 | Update social links | 4 | 4.6 | Pending |
| FR37 | Copy to clipboard | 2 | 2.7 | Pending |
| FR38 | Social links new tab | 2 | 2.7 | Pending |
| FR39 | Test coverage badge | 5 | 5.4 | Pending |
| FR40 | Test documentation link | 5 | 5.4, 5.5 | Pending |
| FR41 | CI/CD status display | 5 | 5.5 | Pending |
| FR42 | Protect admin routes | 3 | 3.3 | Pending |
| FR43 | Session expiration | 3 | 3.4 | Pending |
| FR44 | Secure credentials | 3 | 3.1 | Pending |
| FR45 | Persist content | 4 | 4.2-4.6 | Pending |
| FR46 | Retrieve content | 2 | 2.2-2.7 | Pending |
| FR47 | Content versioning | - | Post-MVP | Deferred |

### Coverage Summary

| Category | FRs | Coverage |
|----------|-----|----------|
| Portfolio Presentation | FR1-FR10 | 100% (10/10) |
| Content Management | FR11-FR20 | 100% (10/10) |
| Media Management | FR21-FR24 | 100% (4/4) |
| Skills & Experience | FR25-FR28 | 100% (4/4) |
| Project Management | FR29-FR33 | 100% (5/5) |
| Contact & Social | FR34-FR38 | 100% (5/5) |
| Testing Showcase | FR39-FR41 | 100% (3/3) |
| Session & Security | FR42-FR44 | 100% (3/3) |
| Content Persistence | FR45-FR46 | 100% (2/2) |
| **TOTAL** | **FR1-FR46** | **100% (46/46)** |

**Note:** FR47 (Content versioning) is marked as "Could" priority in PRD and deferred to Post-MVP.

---

## Summary

### Epic Breakdown

| Epic | Title | Stories | FRs Covered |
|------|-------|---------|-------------|
| 1 | Foundation & Infrastructure | 5 | Setup |
| 2 | Public Portfolio Experience | 8 | FR1-FR10, FR37-FR38, FR46 |
| 3 | Admin Authentication & Access | 4 | FR11-FR12, FR42-FR44 |
| 4 | Content Management System | 8 | FR13-FR20, FR25-FR36, FR45 |
| 5 | Media & Quality Features | 5 | FR21-FR24, FR39-FR41 |
| **TOTAL** | | **30** | **46 FRs** |

### Implementation Order

```
Epic 1: Foundation → Epic 2: Public Portfolio
                  ↘
                    Epic 3: Authentication → Epic 4: Content Management → Epic 5: Media & Quality
```

### Ready for Development

This epic breakdown provides:
- ✅ 30 implementation-ready stories
- ✅ 100% FR coverage (46/46)
- ✅ Technical context from Architecture document
- ✅ UX patterns from UX Design specification
- ✅ Clear dependencies and prerequisites
- ✅ BDD acceptance criteria for each story

**Next Step:** Use `create-story` workflow to generate individual story implementation plans.

---

_For implementation: Use the `create-story` workflow to generate individual story implementation plans from this epic breakdown._

