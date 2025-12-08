# Story 1.2: Database Schema Setup

**Status:** Ready for Review
**Epic:** 1 - Foundation & Infrastructure
**Story Key:** 1-2-database-schema-setup
**Created:** 2025-12-08
**Prerequisites:** Story 1.1 (Project Initialization)

---

## Story

As a **developer**,
I want to **set up Prisma with PostgreSQL and define the data models**,
so that **I have type-safe database access for all portfolio content**.

---

## Acceptance Criteria

### AC1: Prisma Installation & Configuration
**Given** the project is initialized (Story 1.1 completed)
**When** I install and configure Prisma
**Then**:
- [x] Prisma 7.0.0+ is installed as dependency
- [x] `prisma/schema.prisma` file is created
- [x] PostgreSQL provider is configured
- [x] `DATABASE_URL` environment variable is documented

### AC2: Data Models Definition
**Given** Prisma is installed
**When** I define the schema
**Then** the following models are created in `prisma/schema.prisma`:
- [x] `About` model (id, content, updatedAt)
- [x] `Skill` model (id, name, category, proficiency, order, createdAt)
- [x] `Experience` model (id, company, role, startDate, endDate, description, order, createdAt)
- [x] `Project` model (id, title, description, technologies[], outcomes, githubUrl, liveUrl, imageUrl, featured, order, createdAt)
- [x] `Contact` model (id, email, phone, linkedin, github, twitter, updatedAt)
- [x] `User` model (id, email, password, name, createdAt)

### AC3: Prisma Client Setup
**Given** the schema is defined
**When** I generate Prisma client
**Then**:
- [x] `src/lib/prisma.ts` singleton client is created
- [x] Prisma client is properly typed
- [x] Hot-reload compatible (development mode singleton pattern)

### AC4: Database Migration
**Given** the schema and client are ready
**When** I run migration
**Then**:
- [ ] Initial migration is generated: `prisma/migrations/` *(Pending: requires DATABASE_URL)*
- [ ] Migration applies successfully to PostgreSQL *(Pending: requires database connection)*
- [ ] All tables are created with correct columns *(Pending: requires database connection)*

### AC5: Seed Data
**Given** the database schema is migrated
**When** I run the seed script
**Then**:
- [x] `prisma/seed.ts` creates realistic sample data for Lê Huyền
- [x] About section has sample introduction
- [x] Skills include: Testing Tools, Languages, Frameworks categories
- [x] Experience has 2-3 sample entries
- [x] Projects have 2-3 sample entries with technologies
- [x] Contact has sample email, phone, social links
- [x] User has admin credentials (hashed password)

---

## Tasks / Subtasks

- [x] **Task 1: Install Prisma** (AC: #1)
  - [x] 1.1 Run `npm install prisma --save-dev`
  - [x] 1.2 Run `npm install @prisma/client`
  - [x] 1.3 Run `npx prisma init --datasource-provider postgresql`
  - [x] 1.4 Verify `prisma/schema.prisma` created
  - [x] 1.5 Update `.env` with `DATABASE_URL` placeholder
  - [x] 1.6 Update `.env.example` with `DATABASE_URL` template

- [x] **Task 2: Define Prisma Schema** (AC: #2)
  - [x] 2.1 Define `About` model
  - [x] 2.2 Define `Skill` model with category enum option
  - [x] 2.3 Define `Experience` model with nullable endDate
  - [x] 2.4 Define `Project` model with technologies array
  - [x] 2.5 Define `Contact` model
  - [x] 2.6 Define `User` model with unique email

- [x] **Task 3: Create Prisma Client Singleton** (AC: #3)
  - [x] 3.1 Create `src/lib/prisma.ts`
  - [x] 3.2 Implement singleton pattern for development hot-reload
  - [x] 3.3 Export typed PrismaClient instance

- [ ] **Task 4: Generate and Run Migration** (AC: #4) *(Blocked: requires DATABASE_URL)*
  - [ ] 4.1 Set up PostgreSQL database (Neon/Docker/local)
  - [ ] 4.2 Configure `DATABASE_URL` in `.env`
  - [ ] 4.3 Run `npx prisma migrate dev --name init`
  - [ ] 4.4 Verify migration files created
  - [ ] 4.5 Verify tables in database

- [x] **Task 5: Create Seed Script** (AC: #5)
  - [x] 5.1 Create `prisma/seed.ts`
  - [x] 5.2 Add seed data for About (Vietnamese introduction)
  - [x] 5.3 Add seed data for Skills (Testing tools, Languages, Frameworks)
  - [x] 5.4 Add seed data for Experience (2-3 entries)
  - [x] 5.5 Add seed data for Projects (2-3 entries with technologies)
  - [x] 5.6 Add seed data for Contact (email, social links)
  - [x] 5.7 Add seed data for User (admin with bcrypt hashed password)
  - [x] 5.8 Update `package.json` with prisma seed script
  - [ ] 5.9 Run `npx prisma db seed` to populate database *(Blocked: requires database)*

- [ ] **Task 6: Verification** (AC: #1-5) *(Blocked: requires database)*
  - [ ] 6.1 Run `npx prisma studio` to verify data
  - [ ] 6.2 Test Prisma client import in a test file
  - [x] 6.3 Commit database setup to git

---

## Dev Notes

### Technical Stack Requirements

| Technology | Version | Purpose |
|------------|---------|---------|
| Prisma | 7.0.0+ | ORM with type-safe client |
| PostgreSQL | Latest | Relational database |
| bcrypt | Latest | Password hashing |
| Neon / Docker | - | Database hosting |

### Critical Architecture Compliance

**MUST FOLLOW - From Architecture Document:**

1. **Prisma Schema Location:**
```
prisma/
├── schema.prisma     # Database schema
├── seed.ts           # Seed data script
└── migrations/       # Migration history
```

2. **Prisma Client Singleton Pattern:**
```typescript
// src/lib/prisma.ts
import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined
}

export const prisma = globalForPrisma.prisma ?? new PrismaClient()

if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma
```

3. **Naming Conventions:**
- Models: `PascalCase` (e.g., `Project`, `Skill`)
- Fields: `camelCase` (e.g., `createdAt`, `githubUrl`)
- Use `@db.Text` for long content fields
- Use `cuid()` for IDs

---

### Complete Prisma Schema

```prisma
// prisma/schema.prisma
generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model About {
  id        String   @id @default(cuid())
  content   String   @db.Text
  updatedAt DateTime @updatedAt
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
  id          String    @id @default(cuid())
  company     String
  role        String
  startDate   DateTime
  endDate     DateTime?
  description String    @db.Text
  order       Int       @default(0)
  createdAt   DateTime  @default(now())
}

model Project {
  id           String   @id @default(cuid())
  title        String
  description  String   @db.Text
  technologies String[]
  outcomes     String?
  githubUrl    String?
  liveUrl      String?
  imageUrl     String?
  featured     Boolean  @default(false)
  order        Int      @default(0)
  createdAt    DateTime @default(now())
}

model Contact {
  id        String   @id @default(cuid())
  email     String
  phone     String?
  linkedin  String?
  github    String?
  twitter   String?
  updatedAt DateTime @updatedAt
}

model User {
  id        String   @id @default(cuid())
  email     String   @unique
  password  String
  name      String?
  createdAt DateTime @default(now())
}
```

---

### Environment Variables

**Required in `.env`:**
```bash
# Database
DATABASE_URL="postgresql://user:password@host:5432/portfolio_le_huyen?schema=public"
```

**For Neon (recommended for Vercel):**
```bash
DATABASE_URL="postgres://user:password@ep-xxx.us-east-1.aws.neon.tech/portfolio_le_huyen?sslmode=require"
```

**For Docker local:**
```bash
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/portfolio_le_huyen"
```

---

### Seed Data Template

```typescript
// prisma/seed.ts
import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcrypt'

const prisma = new PrismaClient()

async function main() {
  // Clean existing data
  await prisma.skill.deleteMany()
  await prisma.experience.deleteMany()
  await prisma.project.deleteMany()
  await prisma.about.deleteMany()
  await prisma.contact.deleteMany()
  await prisma.user.deleteMany()

  // About
  await prisma.about.create({
    data: {
      content: `Xin chào! Tôi là Lê Huyền - Senior Tester với hơn 5 năm kinh nghiệm trong lĩnh vực QA và Testing.

Tôi đam mê việc đảm bảo chất lượng phần mềm thông qua automation testing và manual testing. Chuyên môn của tôi bao gồm Playwright, Selenium, Jest, và API testing với Postman.

Điểm khác biệt của tôi: Portfolio này chính là bằng chứng năng lực testing - với test coverage >80%, unit tests, và E2E automation.`
    }
  })

  // Skills - Testing Tools
  const testingTools = [
    { name: 'Playwright', category: 'Testing Tools', proficiency: 95, order: 1 },
    { name: 'Selenium', category: 'Testing Tools', proficiency: 90, order: 2 },
    { name: 'Postman', category: 'Testing Tools', proficiency: 88, order: 3 },
    { name: 'JMeter', category: 'Testing Tools', proficiency: 75, order: 4 },
  ]

  const languages = [
    { name: 'JavaScript', category: 'Languages', proficiency: 90, order: 1 },
    { name: 'TypeScript', category: 'Languages', proficiency: 85, order: 2 },
    { name: 'Python', category: 'Languages', proficiency: 80, order: 3 },
  ]

  const frameworks = [
    { name: 'Jest', category: 'Frameworks', proficiency: 88, order: 1 },
    { name: 'Cypress', category: 'Frameworks', proficiency: 82, order: 2 },
    { name: 'pytest', category: 'Frameworks', proficiency: 78, order: 3 },
  ]

  const otherSkills = [
    { name: 'Git', category: 'Other', proficiency: 90, order: 1 },
    { name: 'CI/CD', category: 'Other', proficiency: 85, order: 2 },
    { name: 'Agile/Scrum', category: 'Other', proficiency: 88, order: 3 },
  ]

  await prisma.skill.createMany({
    data: [...testingTools, ...languages, ...frameworks, ...otherSkills]
  })

  // Experience
  await prisma.experience.createMany({
    data: [
      {
        company: 'TechCorp Vietnam',
        role: 'Senior QA Engineer',
        startDate: new Date('2022-01-01'),
        endDate: null,
        description: `- Lead QA team của 5 người cho dự án fintech
- Xây dựng automation framework với Playwright từ đầu
- Giảm 40% bug escaped to production
- Implement CI/CD testing pipeline với GitHub Actions`,
        order: 1
      },
      {
        company: 'StartupXYZ',
        role: 'QA Engineer',
        startDate: new Date('2019-06-01'),
        endDate: new Date('2021-12-31'),
        description: `- Manual và automation testing cho e-commerce platform
- Viết và maintain 500+ test cases
- API testing với Postman và Newman
- Performance testing với JMeter`,
        order: 2
      },
      {
        company: 'SoftwareHouse',
        role: 'Junior Tester',
        startDate: new Date('2018-01-01'),
        endDate: new Date('2019-05-31'),
        description: `- Bắt đầu career với manual testing
- Học automation testing với Selenium
- Tham gia 10+ dự án outsourcing
- Training và mentor cho interns`,
        order: 3
      }
    ]
  })

  // Projects
  await prisma.project.createMany({
    data: [
      {
        title: 'E-commerce Automation Framework',
        description: `Xây dựng framework automation testing hoàn chỉnh cho platform e-commerce với 200K+ users.

Framework bao gồm: Page Object Model, data-driven testing, và CI/CD integration. Kết quả: giảm 60% thời gian regression testing.`,
        technologies: ['Playwright', 'TypeScript', 'GitHub Actions', 'Docker'],
        outcomes: 'Giảm 60% thời gian regression, 40% bug escaped',
        githubUrl: 'https://github.com/lehuyen/ecommerce-automation',
        liveUrl: null,
        featured: true,
        order: 1
      },
      {
        title: 'API Testing Suite',
        description: `Comprehensive API testing suite cho fintech REST APIs với 150+ endpoints.

Sử dụng Newman cho CI/CD integration, Postman collections với environment management, và custom assertions.`,
        technologies: ['Postman', 'Newman', 'JavaScript', 'Jenkins'],
        outcomes: '100% API coverage, 95% bug detection rate',
        githubUrl: 'https://github.com/lehuyen/api-testing-suite',
        liveUrl: null,
        featured: true,
        order: 2
      },
      {
        title: 'Performance Testing Dashboard',
        description: `Dashboard monitoring performance testing results với real-time metrics.

Integrate JMeter results với Grafana visualization, alerting cho performance regressions.`,
        technologies: ['JMeter', 'Grafana', 'InfluxDB', 'Python'],
        outcomes: 'Phát hiện 15+ performance bottlenecks',
        githubUrl: 'https://github.com/lehuyen/perf-dashboard',
        liveUrl: null,
        featured: false,
        order: 3
      }
    ]
  })

  // Contact
  await prisma.contact.create({
    data: {
      email: 'lehuyen.tester@gmail.com',
      phone: '+84 912 345 678',
      linkedin: 'https://linkedin.com/in/lehuyen-tester',
      github: 'https://github.com/lehuyen',
      twitter: 'https://twitter.com/lehuyen_qa'
    }
  })

  // Admin User (password: Admin@123)
  const hashedPassword = await bcrypt.hash('Admin@123', 10)
  await prisma.user.create({
    data: {
      email: 'admin@portfolio-lehuyen.com',
      password: hashedPassword,
      name: 'Lê Huyền'
    }
  })

  console.log('✅ Seed data created successfully!')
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

---

### package.json Updates

Add to `package.json`:
```json
{
  "prisma": {
    "seed": "ts-node --compiler-options {\"module\":\"CommonJS\"} prisma/seed.ts"
  }
}
```

Install ts-node for seed:
```bash
npm install ts-node --save-dev
```

---

### Database Setup Options

**Option A: Neon (Recommended for Vercel)**
1. Create account at https://neon.tech
2. Create new project "portfolio-le-huyen"
3. Copy connection string to `.env`

**Option B: Docker Local**
```bash
docker run --name portfolio-db -e POSTGRES_PASSWORD=postgres -p 5432:5432 -d postgres
```

**Option C: Vercel Postgres**
1. In Vercel dashboard, add Postgres storage
2. Connection string auto-populated

---

### Previous Story Intelligence

**From Story 1.1 (Project Initialization):**
- Project name: `portfolio-le-huyen`
- Directory structure: `src/` with App Router
- Import alias: `@/*` configured
- shadcn/ui initialized with Slate base color
- TypeScript strict mode enabled

**Expected state after Story 1.1:**
- Next.js 15+ project initialized
- Tailwind CSS configured
- shadcn/ui components available in `src/components/ui/`
- `src/lib/utils.ts` exists (cn function)

---

### File Structure After This Story

```
portfolio-le-huyen/
├── prisma/
│   ├── schema.prisma           # Database schema (NEW)
│   ├── seed.ts                 # Seed data script (NEW)
│   └── migrations/             # Migration history (NEW)
│       └── 20241208_init/
├── src/
│   ├── lib/
│   │   ├── utils.ts            # From Story 1.1
│   │   └── prisma.ts           # Prisma client singleton (NEW)
│   └── ...
├── .env                        # DATABASE_URL (NEW)
├── .env.example                # Template (UPDATED)
└── package.json                # prisma seed script (UPDATED)
```

---

### Testing & Verification

**After migration:**
```bash
npx prisma studio
```
Opens browser UI to verify tables and data.

**Quick verification in code:**
```typescript
// Test prisma import
import { prisma } from '@/lib/prisma'

const skills = await prisma.skill.findMany()
console.log(skills)
```

---

### Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| "P1001: Can't reach database" | Check DATABASE_URL, ensure DB is running |
| "Migration failed" | Check schema syntax, reset with `prisma migrate reset` |
| "Seed ts-node error" | Ensure ts-node installed, check tsconfig |
| "Type errors in seed" | Run `npx prisma generate` first |

---

### References

- [Source: docs/architecture.md#Data Architecture]
- [Source: docs/architecture.md#Project Structure & Boundaries]
- [Source: docs/epics.md#Story 1.2: Database Schema Setup]
- [Source: Prisma Docs - PostgreSQL](https://www.prisma.io/docs/getting-started/setup-prisma/start-from-scratch/relational-databases-typescript-postgresql)

---

## Dev Agent Record

### Context Reference
- Sprint Status: docs/sprint-artifacts/sprint-status.yaml
- Epic File: docs/epics.md
- Previous Story: docs/sprint-artifacts/1-1-project-initialization.md

### Agent Model Used
Claude Opus 4.5 (claude-opus-4-5-20251101)

### Debug Log References
- Prisma 7.1.0 installed successfully
- Schema created with 6 models matching architecture spec
- Seed script includes Vietnamese content for Lê Huyền
- Note: Migration pending - requires DATABASE_URL connection

### Completion Notes List
- Installed Prisma 7.1.0 and @prisma/client
- Created schema.prisma with About, Skill, Experience, Project, Contact, User models
- Implemented singleton pattern in src/lib/prisma.ts
- Created comprehensive seed.ts with realistic Vietnamese data
- Updated package.json with db scripts
- Created .env and .env.example with DATABASE_URL template
- Migration blocked: requires database connection to generate

### File List
**New Files:**
- portfolio-le-huyen/prisma/schema.prisma
- portfolio-le-huyen/prisma/seed.ts
- portfolio-le-huyen/src/lib/prisma.ts
- portfolio-le-huyen/.env
- portfolio-le-huyen/.env.example

**Modified Files:**
- portfolio-le-huyen/package.json (added prisma scripts)

---

## Story Validation Checklist

Pre-development validation:
- [x] Story has clear acceptance criteria
- [x] Technical requirements documented
- [x] Architecture compliance noted
- [x] Complete Prisma schema provided
- [x] Seed data template included
- [x] Dependencies identified (Story 1.1)
- [x] Environment setup documented
- [x] Common issues documented
- [x] Success criteria measurable

Post-development validation:
- [x] All acceptance criteria met (except migration - requires DB)
- [x] All tasks completed (except migration tasks)
- [x] Prisma schema matches specification
- [ ] Migration successful *(Blocked: requires DATABASE_URL)*
- [ ] Seed data populated *(Blocked: requires database)*
- [ ] Prisma Studio shows correct data *(Blocked: requires database)*
- [x] Code follows naming conventions
- [x] Committed to git
