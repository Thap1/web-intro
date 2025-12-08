# Story 1.1: Project Initialization

**Status:** Ready for Review
**Epic:** 1 - Foundation & Infrastructure
**Story Key:** 1-1-project-initialization
**Created:** 2025-12-07

---

## Story

As a **developer**,
I want to **initialize the Next.js 14+ project with TypeScript and Tailwind CSS**,
so that **I have a solid foundation to build the portfolio**.

---

## Acceptance Criteria

### AC1: Next.js Project Structure
**Given** I have Node.js 20+ installed
**When** I run the initialization commands
**Then** a new Next.js project is created with:
- [x] TypeScript strict mode enabled
- [x] Tailwind CSS configured
- [x] ESLint setup
- [x] App Router (`/app` directory)
- [x] `src/` directory structure
- [x] `@/*` import alias

### AC2: shadcn/ui Integration
**Given** the Next.js project is initialized
**When** I initialize shadcn/ui
**Then**:
- [x] `components.json` configuration file is created
- [x] Core components are installed: button, card, badge, input, dialog, sonner (replaced deprecated toast), table, skeleton, sheet, avatar
- [x] CSS variables for theming are configured
- [x] Components are placed in `src/components/ui/`

### AC3: Development Environment Verification
**Given** the project is fully initialized
**When** I run `npm run dev`
**Then**:
- [x] Turbopack runs successfully (fast development server)
- [x] No TypeScript errors
- [x] No ESLint warnings
- [x] Default page renders at http://localhost:3000

---

## Tasks / Subtasks

- [x] **Task 1: Create Next.js Project** (AC: #1)
  - [x] 1.1 Run `npx create-next-app@latest` with recommended options
  - [x] 1.2 Verify project structure: `src/app/`, `src/components/`
  - [x] 1.3 Verify TypeScript strict mode in `tsconfig.json`
  - [x] 1.4 Verify Tailwind CSS via `@tailwindcss/postcss` (Tailwind v4)
  - [x] 1.5 Verify ESLint configuration

- [x] **Task 2: Initialize shadcn/ui** (AC: #2)
  - [x] 2.1 Run `npx shadcn init` with configuration
  - [x] 2.2 Select slate base color (để match UX spec dark theme)
  - [x] 2.3 Configure CSS variables option
  - [x] 2.4 Verify `components.json` created

- [x] **Task 3: Install Core shadcn Components** (AC: #2)
  - [x] 3.1 Run: `npx shadcn add button card badge input dialog sonner table skeleton sheet avatar`
  - [x] 3.2 Verify components in `src/components/ui/`
  - [x] 3.3 Verify imports work correctly (build passes)

- [x] **Task 4: Verify Development Environment** (AC: #3)
  - [x] 4.1 Run `npm run dev` - verify Turbopack starts
  - [x] 4.2 Open http://localhost:3000 - verify default page
  - [x] 4.3 Run `npm run lint` - verify no errors
  - [x] 4.4 Run `npm run build` - verify production build works

- [x] **Task 5: Initial Cleanup** (AC: #1, #3)
  - [x] 5.1 Clean up default page content in `src/app/page.tsx`
  - [x] 5.2 Update `src/app/layout.tsx` với basic metadata
  - [x] 5.3 Commit initial setup to git

---

## Dev Notes

### Technical Stack (from Architecture)
| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js | 15+ (latest) | React framework with App Router |
| TypeScript | Strict mode | Type safety |
| Tailwind CSS | v4 | Styling |
| shadcn/ui | CLI 3.0 | Component library |
| Node.js | 20+ | Runtime |

### Critical Architecture Compliance

**MUST FOLLOW - Từ Architecture Document:**

1. **Folder Structure Pattern:**
```
src/
├── app/                    # Next.js App Router
├── components/
│   └── ui/                 # shadcn/ui components (auto-generated)
├── lib/                    # Utilities
└── ...
```

2. **Naming Conventions:**
- Components: `PascalCase` (e.g., `Button.tsx`)
- Files: Match component name exactly
- Import alias: `@/*` for all src imports

3. **TypeScript Settings:**
```json
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true
  }
}
```

### Exact Commands to Execute

**Step 1: Create Next.js Project**
```bash
npx create-next-app@latest portfolio-le-huyen --typescript --tailwind --eslint --app --src-dir --turbopack --import-alias "@/*"
```

**Step 2: Navigate and Initialize shadcn/ui**
```bash
cd portfolio-le-huyen
npx shadcn init
```
- Select "Slate" as base color (matches dark theme từ UX)
- Enable CSS variables
- Use `src/` directory

**Step 3: Add Core Components**
```bash
npx shadcn add button card badge input dialog toast table skeleton sheet avatar
```

### Latest Tech Information (Research 2025-12-07)

**Next.js Updates:**
- Next.js 15.5/16 now available với Turbopack stable
- React 19.2 support với View Transitions
- Turbopack là default bundler cho all apps

**shadcn/ui Updates:**
- CLI 3.0 shipped với namespaced registries
- Command mới: `npx shadcn init` (không phải `npx shadcn@latest init` hay `npx shadcn-ui init`)
- Next.js 16 support đầy đủ

**Sources:**
- [Next.js 15.5](https://nextjs.org/blog/next-15-5)
- [shadcn/ui CLI](https://ui.shadcn.com/docs/cli)

### UX Design Context

**Từ UX Specification:**
- Design System: shadcn/ui + Tailwind CSS
- Dark Theme với colors:
  - Background: `#0f172a` (slate-900)
  - Primary: `#06b6d4` (cyan-500)
  - Accent: `#10b981` (emerald-500)

**shadcn init config recommendation:**
- Base color: **Slate** (matches slate-900 background)
- CSS Variables: **Yes** (required for theming)

### Environment Setup Checklist

**Prerequisites:**
- [ ] Node.js 20+ installed
- [ ] npm/yarn/pnpm available
- [ ] Git installed
- [ ] Code editor (VS Code recommended)

**Post-Initialization:**
- [ ] `.env.local` created (will be needed for Story 1.2)
- [ ] `.gitignore` properly configured
- [ ] README.md basic setup

---

### Project Structure Notes

**Expected Final Structure After This Story:**
```
portfolio-le-huyen/
├── .eslintrc.json
├── .gitignore
├── components.json          # shadcn config
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── tailwind.config.ts
├── tsconfig.json
├── public/
├── src/
│   ├── app/
│   │   ├── globals.css      # Tailwind + shadcn styles
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   └── ui/              # shadcn components
│   │       ├── button.tsx
│   │       ├── card.tsx
│   │       ├── badge.tsx
│   │       ├── input.tsx
│   │       ├── dialog.tsx
│   │       ├── toast.tsx
│   │       ├── table.tsx
│   │       ├── skeleton.tsx
│   │       ├── sheet.tsx
│   │       └── avatar.tsx
│   └── lib/
│       └── utils.ts         # cn utility function
```

---

### References

- [Source: docs/architecture.md#Starter Template Evaluation]
- [Source: docs/architecture.md#Project Structure & Boundaries]
- [Source: docs/ux-design-specification.md#Design System Foundation]
- [Source: docs/epics.md#Story 1.1: Project Initialization]
- [Source: docs/prd.md#Implementation Tech Stack]

---

## Dev Agent Record

### Context Reference
- Sprint Status: docs/sprint-artifacts/sprint-status.yaml
- Epic File: docs/epics.md

### Agent Model Used
Claude Opus 4.5 (claude-opus-4-5-20251101)

### Debug Log References
- Build completed successfully with Next.js 16.0.7 + Turbopack
- ESLint passed with no errors
- Note: `toast` component deprecated, replaced with `sonner`
- Warning about multiple lockfiles (parent directory has package-lock.json) - non-blocking

### Completion Notes List
- Created Next.js 16.0.7 project with TypeScript strict mode
- Configured Tailwind CSS v4 via @tailwindcss/postcss plugin
- Initialized shadcn/ui CLI 3.5.1 with slate base color and CSS variables
- Installed 10 core shadcn components
- Cleaned up default page with portfolio placeholder
- Updated metadata for Portfolio Lê Huyền
- Committed all changes to git

### File List
**New Files:**
- portfolio-le-huyen/.gitignore
- portfolio-le-huyen/README.md
- portfolio-le-huyen/components.json
- portfolio-le-huyen/eslint.config.mjs
- portfolio-le-huyen/next.config.ts
- portfolio-le-huyen/package.json
- portfolio-le-huyen/package-lock.json
- portfolio-le-huyen/postcss.config.mjs
- portfolio-le-huyen/tsconfig.json
- portfolio-le-huyen/public/file.svg
- portfolio-le-huyen/public/globe.svg
- portfolio-le-huyen/public/next.svg
- portfolio-le-huyen/public/vercel.svg
- portfolio-le-huyen/public/window.svg
- portfolio-le-huyen/src/app/favicon.ico
- portfolio-le-huyen/src/app/globals.css
- portfolio-le-huyen/src/app/layout.tsx
- portfolio-le-huyen/src/app/page.tsx
- portfolio-le-huyen/src/components/ui/avatar.tsx
- portfolio-le-huyen/src/components/ui/badge.tsx
- portfolio-le-huyen/src/components/ui/button.tsx
- portfolio-le-huyen/src/components/ui/card.tsx
- portfolio-le-huyen/src/components/ui/dialog.tsx
- portfolio-le-huyen/src/components/ui/input.tsx
- portfolio-le-huyen/src/components/ui/sheet.tsx
- portfolio-le-huyen/src/components/ui/skeleton.tsx
- portfolio-le-huyen/src/components/ui/sonner.tsx
- portfolio-le-huyen/src/components/ui/table.tsx
- portfolio-le-huyen/src/lib/utils.ts

**Modified Files:**
- docs/sprint-artifacts/sprint-status.yaml (status: ready-for-dev → in-progress)

---

## Story Validation Checklist

Pre-development validation:
- [x] Story has clear acceptance criteria
- [x] Technical requirements documented
- [x] Architecture compliance noted
- [x] Commands are specific and tested
- [x] Dependencies identified (none - this is first story)
- [x] Success criteria measurable

Post-development validation:
- [x] All acceptance criteria met
- [x] All tasks completed
- [x] Code follows naming conventions
- [x] No TypeScript errors
- [x] Build successful
- [x] Committed to git

---

## Change Log

| Date | Change | Author |
|------|--------|--------|
| 2025-12-08 | Story implementation completed - Next.js 16 project initialized with TypeScript, Tailwind CSS v4, and shadcn/ui | Claude Opus 4.5 |
