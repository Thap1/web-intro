# Story 1.5: Vercel Deployment Configuration

**Status:** Ready for Review
**Epic:** 1 - Foundation & Infrastructure
**Story Key:** 1-5-vercel-deployment-configuration
**Created:** 2025-12-08
**Prerequisites:** Story 1.1, Story 1.2

---

## Story

As a **developer**,
I want the **portfolio to auto-deploy to Vercel on push to main**,
so that **changes are live immediately after merge**.

---

## Acceptance Criteria

### AC1: Vercel Project Setup
**Given** the project is connected to Vercel
**When** I push to the `main` branch
**Then**:
- [ ] Vercel automatically deploys to production
- [ ] Build completes successfully
- [ ] Site is accessible at production URL

### AC2: Preview Deployments
**Given** a pull request is opened
**When** Vercel detects the PR
**Then**:
- [ ] Preview deployment is created automatically
- [ ] Unique preview URL is generated
- [ ] Preview URL is posted to PR comments

### AC3: Environment Variables
**Given** the project needs secrets
**When** I configure Vercel
**Then** environment variables are set:
- [ ] `DATABASE_URL` - PostgreSQL connection string
- [ ] `NEXTAUTH_SECRET` - Auth.js secret (32+ chars)
- [ ] `NEXTAUTH_URL` - Production URL
- [ ] `UPLOADTHING_SECRET` - UploadThing API key
- [ ] `UPLOADTHING_APP_ID` - UploadThing app ID

### AC4: Documentation
**Given** the project is deployed
**When** a new developer joins
**Then**:
- [x] `.env.example` documents all required variables
- [x] README includes deployment instructions
- [ ] Production URL is documented

---

## Tasks / Subtasks

- [ ] **Task 1: Create Vercel Account & Project** (AC: #1)
  - [ ] 1.1 Sign up/login to Vercel (vercel.com)
  - [ ] 1.2 Import GitHub repository
  - [ ] 1.3 Select Next.js framework preset
  - [ ] 1.4 Configure project name: `portfolio-le-huyen`
  - [ ] 1.5 Initial deployment (will fail without env vars)

- [ ] **Task 2: Set Up Database** (AC: #3)
  - [ ] 2.1 Option A: Create Neon database (neon.tech)
  - [ ] 2.2 Option B: Add Vercel Postgres from dashboard
  - [ ] 2.3 Copy connection string
  - [ ] 2.4 Add `DATABASE_URL` to Vercel env vars

- [ ] **Task 3: Configure Environment Variables** (AC: #3)
  - [ ] 3.1 Generate `NEXTAUTH_SECRET`: `openssl rand -base64 32`
  - [ ] 3.2 Set `NEXTAUTH_URL` to production domain
  - [ ] 3.3 Create UploadThing account (uploadthing.com)
  - [ ] 3.4 Add `UPLOADTHING_SECRET` and `UPLOADTHING_APP_ID`
  - [ ] 3.5 Set env vars for Production AND Preview

- [ ] **Task 4: Verify Deployments** (AC: #1, #2)
  - [ ] 4.1 Trigger redeploy after env vars set
  - [ ] 4.2 Verify production deployment succeeds
  - [ ] 4.3 Create test PR to verify preview deployment
  - [ ] 4.4 Check preview URL works

- [x] **Task 5: Documentation** (AC: #4)
  - [x] 5.1 Update `.env.example` with all variables
  - [x] 5.2 Update README with deployment section
  - [ ] 5.3 Document production URL
  - [ ] 5.4 Commit documentation

---

## Dev Notes

### Required Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `DATABASE_URL` | PostgreSQL connection | `postgres://user:pass@host/db` |
| `NEXTAUTH_SECRET` | Auth.js encryption key | 32+ character random string |
| `NEXTAUTH_URL` | Production URL | `https://portfolio-le-huyen.vercel.app` |
| `UPLOADTHING_SECRET` | UploadThing API secret | From UploadThing dashboard |
| `UPLOADTHING_APP_ID` | UploadThing app ID | From UploadThing dashboard |

---

### Complete .env.example

```bash
# .env.example
# Copy this file to .env.local and fill in the values

# Database (PostgreSQL)
# Get from Neon (neon.tech) or Vercel Postgres
DATABASE_URL="postgresql://user:password@host:5432/database?schema=public"

# Auth.js / NextAuth
# Generate with: openssl rand -base64 32
NEXTAUTH_SECRET="your-32-char-secret-here"
# Production URL (no trailing slash)
NEXTAUTH_URL="http://localhost:3000"

# UploadThing (uploadthing.com)
# Get from UploadThing dashboard
UPLOADTHING_SECRET="sk_live_xxxxx"
UPLOADTHING_APP_ID="xxxxx"
```

---

### Vercel Project Settings

**Build & Development Settings:**
- Framework Preset: `Next.js`
- Build Command: `npm run build` (default)
- Output Directory: `.next` (default)
- Install Command: `npm ci` (default)

**Node.js Version:**
- Select: `20.x`

**Root Directory:**
- Leave empty (project root)

---

### Database Options

**Option A: Neon (Recommended)**
1. Go to https://neon.tech
2. Create account / Sign in
3. Create new project: `portfolio-le-huyen`
4. Copy connection string
5. Add to Vercel as `DATABASE_URL`

**Option B: Vercel Postgres**
1. In Vercel dashboard → Storage → Create Database
2. Select Postgres
3. Connection string auto-added to env vars

**Option C: Supabase**
1. Go to https://supabase.com
2. Create project
3. Get connection string from Settings → Database

---

### Generate NEXTAUTH_SECRET

```bash
# Linux/Mac
openssl rand -base64 32

# PowerShell (Windows)
[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 }) -as [byte[]])

# Or use online generator
# https://generate-secret.vercel.app/32
```

---

### UploadThing Setup

1. Go to https://uploadthing.com
2. Sign up with GitHub
3. Create new app: `portfolio-le-huyen`
4. Copy `UPLOADTHING_SECRET` from dashboard
5. Copy `UPLOADTHING_APP_ID` from dashboard
6. Add both to Vercel env vars

---

### Vercel CLI (Optional)

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Link project
vercel link

# Pull env vars to local
vercel env pull .env.local

# Deploy preview
vercel

# Deploy production
vercel --prod
```

---

### Domain Configuration (Optional)

If you have a custom domain:

1. Go to Vercel project → Settings → Domains
2. Add domain: `portfolio-lehuyen.com`
3. Configure DNS at registrar
4. Wait for SSL certificate

---

### Previous Story Dependencies

**Story 1.1:** Project initialized
**Story 1.2:** Prisma requires `DATABASE_URL`
**Story 1.3:** Theme configured
**Story 1.4:** CI/CD workflow created

---

### File Structure Updates

```
portfolio-le-huyen/
├── .env.example            # UPDATED: All env vars documented
├── .env.local              # LOCAL ONLY: Actual values (gitignored)
├── README.md               # UPDATED: Deployment section
└── ...
```

---

### README Deployment Section

```markdown
## Deployment

This project is deployed on [Vercel](https://vercel.com).

### Environment Variables

Copy `.env.example` to `.env.local` and fill in:

| Variable | Description |
|----------|-------------|
| `DATABASE_URL` | PostgreSQL connection string |
| `NEXTAUTH_SECRET` | Auth.js secret (32+ chars) |
| `NEXTAUTH_URL` | Production URL |
| `UPLOADTHING_SECRET` | UploadThing API key |
| `UPLOADTHING_APP_ID` | UploadThing app ID |

### Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/portfolio-le-huyen)

### Production URL

🌐 [https://portfolio-le-huyen.vercel.app](https://portfolio-le-huyen.vercel.app)
```

---

### Verification Checklist

**Production Deployment:**
```
1. Push to main branch
2. Check Vercel dashboard for build
3. Wait for deployment
4. Access production URL
5. Verify page loads correctly
```

**Preview Deployment:**
```
1. Create feature branch
2. Push and open PR
3. Wait for Vercel bot comment
4. Click preview URL
5. Verify changes visible
```

---

### Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| Build fails: missing env var | Add env var in Vercel dashboard |
| Prisma: cannot reach database | Check DATABASE_URL, ensure Neon allows connections |
| 500 error on production | Check Vercel logs for error details |
| Preview not deploying | Check Vercel GitHub app permissions |
| SSL error | Wait for certificate provisioning (up to 24h) |

---

### Post-Deployment Verification

After successful deployment, verify:

- [ ] Homepage loads at production URL
- [ ] No console errors
- [ ] Database connection works (check Prisma logs)
- [ ] Environment variables are accessible
- [ ] Preview deployments work on PRs

---

### References

- [Source: docs/architecture.md#Infrastructure & Deployment]
- [Source: docs/epics.md#Story 1.5: Vercel Deployment Configuration]
- [Source: Vercel Docs](https://vercel.com/docs)
- [Source: Neon Docs](https://neon.tech/docs)
- [Source: UploadThing Docs](https://docs.uploadthing.com)

---

## Dev Agent Record

### Context Reference
- Sprint Status: docs/sprint-artifacts/sprint-status.yaml
- Epic File: docs/epics.md
- Previous Stories: 1-1, 1-2, 1-3, 1-4

### Agent Model Used
{{agent_model_name_version}}

### Debug Log References
_To be filled during implementation_

### Completion Notes List
_To be filled during implementation_

### File List
_To be filled during implementation with all created/modified files_

---

## Story Validation Checklist

Pre-development validation:
- [x] Story has clear acceptance criteria
- [x] Environment variables documented
- [x] Database options provided
- [x] Step-by-step Vercel setup
- [x] .env.example template provided
- [x] Dependencies identified (Story 1.1, 1.2)
- [x] Common issues documented

Post-development validation:
- [ ] All acceptance criteria met
- [ ] Production deployment successful
- [ ] Preview deployments work
- [ ] All env vars configured
- [ ] .env.example updated
- [ ] README updated
- [ ] Code committed to git
