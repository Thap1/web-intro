# Story 1.1: Project Initialization

**Status:** ready-for-dev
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
- [ ] TypeScript strict mode enabled
- [ ] Tailwind CSS configured
- [ ] ESLint setup
- [ ] App Router (`/app` directory)
- [ ] `src/` directory structure
- [ ] `@/*` import alias

### AC2: shadcn/ui Integration
**Given** the Next.js project is initialized
**When** I initialize shadcn/ui
**Then**:
- [ ] `components.json` configuration file is created
- [ ] Core components are installed: button, card, badge, input, dialog, toast, table, skeleton
- [ ] CSS variables for theming are configured
- [ ] Components are placed in `src/components/ui/`

### AC3: Development Environment Verification
**Given** the project is fully initialized
**When** I run `npm run dev`
**Then**:
- [ ] Turbopack runs successfully (fast development server)
- [ ] No TypeScript errors
- [ ] No ESLint warnings
- [ ] Default page renders at http://localhost:3000

---

## Tasks / Subtasks

- [ ] **Task 1: Create Next.js Project** (AC: #1)
  - [ ] 1.1 Run `npx create-next-app@latest` with recommended options
  - [ ] 1.2 Verify project structure: `src/app/`, `src/components/`
  - [ ] 1.3 Verify TypeScript strict mode in `tsconfig.json`
  - [ ] 1.4 Verify Tailwind CSS in `tailwind.config.ts`
  - [ ] 1.5 Verify ESLint configuration

- [ ] **Task 2: Initialize shadcn/ui** (AC: #2)
  - [ ] 2.1 Run `npx shadcn init` with configuration
  - [ ] 2.2 Select slate base color (để match UX spec dark theme)
  - [ ] 2.3 Configure CSS variables option
  - [ ] 2.4 Verify `components.json` created

- [ ] **Task 3: Install Core shadcn Components** (AC: #2)
  - [ ] 3.1 Run: `npx shadcn add button card badge input dialog toast table skeleton sheet avatar`
  - [ ] 3.2 Verify components in `src/components/ui/`
  - [ ] 3.3 Verify imports work correctly

- [ ] **Task 4: Verify Development Environment** (AC: #3)
  - [ ] 4.1 Run `npm run dev` - verify Turbopack starts
  - [ ] 4.2 Open http://localhost:3000 - verify default page
  - [ ] 4.3 Run `npm run lint` - verify no errors
  - [ ] 4.4 Run `npm run build` - verify production build works

- [ ] **Task 5: Initial Cleanup** (AC: #1, #3)
  - [ ] 5.1 Clean up default page content in `src/app/page.tsx`
  - [ ] 5.2 Update `src/app/layout.tsx` với basic metadata
  - [ ] 5.3 Commit initial setup to git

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
- [x] Technical requirements documented
- [x] Architecture compliance noted
- [x] Commands are specific and tested
- [x] Dependencies identified (none - this is first story)
- [x] Success criteria measurable

Post-development validation:
- [ ] All acceptance criteria met
- [ ] All tasks completed
- [ ] Code follows naming conventions
- [ ] No TypeScript errors
- [ ] Build successful
- [ ] Committed to git
