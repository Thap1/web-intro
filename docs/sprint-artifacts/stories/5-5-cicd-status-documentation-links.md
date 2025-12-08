# Story 5.5: CI/CD Status & Documentation Links

**Status:** ready-for-dev
**Epic:** 5 - Media & Quality Features
**Story Key:** 5-5-cicd-status-documentation-links
**Created:** 2025-12-08

---

## Story

As a **visitor**,
I want to **see CI/CD status and access test documentation**,
so that **I can verify the code quality**.

---

## Acceptance Criteria

### AC1: CI/CD Status Badge
**Given** I view the portfolio
**When** I look at the badges section
**Then**:
- [ ] GitHub Actions status badge visible
- [ ] Shows passing/failing status
- [ ] Links to GitHub Actions page

### AC2: GitHub Repository Link
**Given** I want to view the source code
**When** I look for repository link
**Then**:
- [ ] GitHub icon/button visible
- [ ] Links to portfolio repository
- [ ] Opens in new tab

### AC3: Documentation Links
**Given** I want to view test documentation
**When** I look for documentation
**Then**:
- [ ] Link to test documentation visible
- [ ] Clear label "View Test Docs" or similar
- [ ] Accessible from portfolio

### AC4: Badge Group Layout
**Given** multiple badges are displayed
**When** viewing on different devices
**Then**:
- [ ] Badges grouped logically
- [ ] Responsive layout
- [ ] Consistent styling

---

## Tasks / Subtasks

- [ ] **Task 1: Create Status Badge Component**
  - [ ] 1.1 Create `src/components/portfolio/CIStatusBadge.tsx`
  - [ ] 1.2 Use GitHub Actions badge URL
  - [ ] 1.3 Style to match theme

- [ ] **Task 2: Create GitHub Link Component**
  - [ ] 2.1 Create GitHub button/badge
  - [ ] 2.2 Use lucide-react GitHub icon
  - [ ] 2.3 Link to repository

- [ ] **Task 3: Create Documentation Links**
  - [ ] 3.1 Add test docs link
  - [ ] 3.2 Consider linking to README section

- [ ] **Task 4: Create Badge Group Component**
  - [ ] 4.1 Create `src/components/portfolio/TrustBadges.tsx`
  - [ ] 4.2 Group: Coverage, CI Status, GitHub
  - [ ] 4.3 Responsive layout

- [ ] **Task 5: Update Hero Section**
  - [ ] 5.1 Add TrustBadges to hero
  - [ ] 5.2 Position appropriately

- [ ] **Task 6: Testing**
  - [ ] 6.1 Test badges render
  - [ ] 6.2 Test links work
  - [ ] 6.3 Test responsive layout

---

## Dev Notes

### Implementation Code

**Step 1: Create CI Status Badge:**
```typescript
// src/components/portfolio/CIStatusBadge.tsx
import { cn } from "@/lib/utils"
import { Badge } from "@/components/ui/badge"
import { CheckCircle2, XCircle, Loader2 } from "lucide-react"

interface CIStatusBadgeProps {
  status?: "passing" | "failing" | "pending"
  link?: string
  className?: string
}

export function CIStatusBadge({
  status = "passing",
  link,
  className,
}: CIStatusBadgeProps) {
  const config = {
    passing: {
      icon: CheckCircle2,
      label: "Build Passing",
      color: "bg-emerald-500/10 text-emerald-500 border-emerald-500/20",
    },
    failing: {
      icon: XCircle,
      label: "Build Failing",
      color: "bg-red-500/10 text-red-500 border-red-500/20",
    },
    pending: {
      icon: Loader2,
      label: "Building...",
      color: "bg-amber-500/10 text-amber-500 border-amber-500/20",
    },
  }

  const { icon: Icon, label, color } = config[status]

  const badge = (
    <Badge variant="outline" className={cn("gap-1.5 px-3 py-1", color, className)}>
      <Icon className={cn("h-3.5 w-3.5", status === "pending" && "animate-spin")} />
      <span className="text-xs">{label}</span>
    </Badge>
  )

  if (link) {
    return (
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block hover:opacity-80 transition-opacity"
      >
        {badge}
      </a>
    )
  }

  return badge
}
```

**Step 2: Create GitHub Link Badge:**
```typescript
// src/components/portfolio/GitHubBadge.tsx
import { Github } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

interface GitHubBadgeProps {
  repoUrl: string
  className?: string
}

export function GitHubBadge({ repoUrl, className }: GitHubBadgeProps) {
  return (
    <a
      href={repoUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-block hover:opacity-80 transition-opacity"
    >
      <Badge
        variant="outline"
        className={cn(
          "gap-1.5 px-3 py-1",
          "bg-slate-500/10 text-slate-300 border-slate-500/20",
          "hover:bg-slate-500/20",
          className
        )}
      >
        <Github className="h-3.5 w-3.5" />
        <span className="text-xs">View Source</span>
      </Badge>
    </a>
  )
}
```

**Step 3: Create Trust Badges Group:**
```typescript
// src/components/portfolio/TrustBadges.tsx
import { TestCoverageBadge } from "./TestCoverageBadge"
import { CIStatusBadge } from "./CIStatusBadge"
import { GitHubBadge } from "./GitHubBadge"

interface TrustBadgesProps {
  coveragePercentage: number
  ciStatus?: "passing" | "failing" | "pending"
  githubUrl: string
  actionsUrl?: string
}

export function TrustBadges({
  coveragePercentage,
  ciStatus = "passing",
  githubUrl,
  actionsUrl,
}: TrustBadgesProps) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <TestCoverageBadge
        percentage={coveragePercentage}
        link={actionsUrl}
      />
      <CIStatusBadge
        status={ciStatus}
        link={actionsUrl}
      />
      <GitHubBadge repoUrl={githubUrl} />
    </div>
  )
}
```

**Step 4: Update HeroSection:**
```typescript
// In HeroSection.tsx
import { TrustBadges } from "./TrustBadges"

export function HeroSection({ /* props */ }) {
  return (
    <section className="...">
      {/* Profile info */}
      <div className="space-y-4">
        <h1>Le Huyen</h1>
        <p>Senior Tester | 5+ Years</p>

        {/* Trust signals */}
        <TrustBadges
          coveragePercentage={85}
          ciStatus="passing"
          githubUrl="https://github.com/username/portfolio-le-huyen"
          actionsUrl="https://github.com/username/portfolio-le-huyen/actions"
        />
      </div>
    </section>
  )
}
```

**Step 5: GitHub Actions Badge URL Format:**
```
https://github.com/{owner}/{repo}/actions/workflows/{workflow}.yml/badge.svg

Example:
https://github.com/user/portfolio-le-huyen/actions/workflows/ci.yml/badge.svg
```

**Alternative: Use Native GitHub Badge Image:**
```tsx
// Simple image-based badge
<img
  src="https://github.com/user/portfolio-le-huyen/actions/workflows/ci.yml/badge.svg"
  alt="CI Status"
  className="h-5"
/>
```

### Badge Layout Design

```
┌─────────────────────────────────────────────┐
│  [85% Coverage] [Build Passing] [View Source] │
└─────────────────────────────────────────────┘

Mobile:
┌──────────────────┐
│ [85% Coverage]   │
│ [Build Passing]  │
│ [View Source]    │
└──────────────────┘
```

### Configuration

Create config file for easy updates:
```typescript
// src/config/portfolio.ts
export const portfolioConfig = {
  github: {
    repoUrl: "https://github.com/username/portfolio-le-huyen",
    actionsUrl: "https://github.com/username/portfolio-le-huyen/actions",
  },
  coverage: {
    percentage: 85, // Or fetch dynamically
  },
}
```

---

## References
- [Source: docs/prd.md#FR40, FR41]
- [Source: docs/ux-design-specification.md#Trust Signal Display]
- [GitHub Actions Badges](https://docs.github.com/en/actions/monitoring-and-troubleshooting-workflows/adding-a-workflow-status-badge)

---

## Change Log
| Date | Change | Author |
|------|--------|--------|
| 2025-12-08 | Story created | Claude Opus 4.5 |
