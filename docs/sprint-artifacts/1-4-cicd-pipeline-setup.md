# Story 1.4: CI/CD Pipeline Setup

**Status:** Ready for Review
**Epic:** 1 - Foundation & Infrastructure
**Story Key:** 1-4-cicd-pipeline-setup
**Created:** 2025-12-08
**Prerequisites:** Story 1.1 (Project Initialization)

---

## Story

As a **developer**,
I want to have **automated testing and linting on pull requests**,
so that **code quality is maintained throughout development**.

---

## Acceptance Criteria

### AC1: GitHub Actions Workflow
**Given** the project has tests configured
**When** a pull request is opened
**Then** GitHub Actions runs:
- [x] TypeScript type checking (`tsc --noEmit`)
- [x] ESLint linting (`npm run lint`)
- [x] Unit tests with Jest (when available)
- [x] Build verification (`next build`)

### AC2: Workflow Configuration
**Given** the workflow is triggered
**When** the CI pipeline runs
**Then**:
- [x] Workflow file is at `.github/workflows/ci.yml`
- [x] Uses Node.js 20
- [x] Caches npm dependencies for faster builds
- [x] Runs on `push` to main and `pull_request`

### AC3: Test Infrastructure Setup
**Given** CI needs to run tests
**When** I set up Jest
**Then**:
- [x] Jest is installed and configured
- [x] `jest.config.ts` is created
- [x] `@testing-library/react` is installed
- [x] Sample test file exists to verify setup
- [x] `npm test` command works

### AC4: Quality Gates
**Given** CI runs successfully
**When** checks complete
**Then**:
- [ ] PR cannot be merged if checks fail *(Manual: requires GitHub branch protection setup)*
- [x] Test coverage report is generated
- [x] Coverage threshold is set (>80% target)

---

## Tasks / Subtasks

- [x] **Task 1: Install Testing Dependencies** (AC: #3)
  - [x] 1.1 Install Jest: `npm install -D jest @types/jest ts-jest`
  - [x] 1.2 Install React Testing Library: `npm install -D @testing-library/react @testing-library/jest-dom`
  - [x] 1.3 Install jest-environment-jsdom: `npm install -D jest-environment-jsdom`
  - [x] 1.4 Create `jest.config.ts`
  - [x] 1.5 Create `jest.setup.ts` for testing-library

- [x] **Task 2: Create Sample Tests** (AC: #3)
  - [x] 2.1 Create `src/__tests__/` directory
  - [x] 2.2 Create sample component test
  - [x] 2.3 Run `npm test` to verify setup
  - [x] 2.4 Add test script to package.json

- [x] **Task 3: Create GitHub Actions Workflow** (AC: #1, #2)
  - [x] 3.1 Create `.github/workflows/` directory
  - [x] 3.2 Create `ci.yml` workflow file
  - [x] 3.3 Configure Node.js 20 setup
  - [x] 3.4 Configure npm caching
  - [x] 3.5 Add type-check, lint, test, build steps

- [x] **Task 4: Configure Coverage Reporting** (AC: #4)
  - [x] 4.1 Update Jest config for coverage
  - [x] 4.2 Set coverage thresholds
  - [x] 4.3 Add coverage to CI output
  - [ ] 4.4 Create coverage badge (optional)

- [ ] **Task 5: Verification** (AC: #1-4) *(Manual: requires GitHub PR)*
  - [ ] 5.1 Push to feature branch
  - [ ] 5.2 Create test PR
  - [ ] 5.3 Verify all checks pass
  - [ ] 5.4 Verify checks block merge on failure
  - [x] 5.5 Commit final configuration

---

## Dev Notes

### Testing Stack

| Package | Purpose |
|---------|---------|
| jest | Test runner |
| ts-jest | TypeScript support |
| @types/jest | Jest type definitions |
| @testing-library/react | React component testing |
| @testing-library/jest-dom | DOM matchers |
| jest-environment-jsdom | Browser environment |

---

### Complete jest.config.ts

```typescript
// jest.config.ts
import type { Config } from 'jest'
import nextJest from 'next/jest.js'

const createJestConfig = nextJest({
  // Provide the path to your Next.js app to load next.config.js and .env files
  dir: './',
})

const config: Config = {
  coverageProvider: 'v8',
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  moduleNameMapper: {
    '^@/(.*)$': '<rootDir>/src/$1',
  },
  testPathIgnorePatterns: ['<rootDir>/node_modules/', '<rootDir>/.next/'],
  collectCoverageFrom: [
    'src/**/*.{js,jsx,ts,tsx}',
    '!src/**/*.d.ts',
    '!src/**/*.stories.{js,jsx,ts,tsx}',
    '!src/app/api/**/*',
  ],
  coverageThreshold: {
    global: {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: 80,
    },
  },
}

export default createJestConfig(config)
```

---

### jest.setup.ts

```typescript
// jest.setup.ts
import '@testing-library/jest-dom'
```

---

### Complete GitHub Actions Workflow

```yaml
# .github/workflows/ci.yml
name: CI

on:
  push:
    branches: [main]
  pull_request:
    branches: [main]

jobs:
  quality:
    name: Code Quality
    runs-on: ubuntu-latest

    steps:
      - name: Checkout repository
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Type check
        run: npm run type-check

      - name: Lint
        run: npm run lint

      - name: Run tests
        run: npm test -- --coverage --passWithNoTests

      - name: Build
        run: npm run build

      - name: Upload coverage report
        uses: actions/upload-artifact@v4
        if: always()
        with:
          name: coverage-report
          path: coverage/
          retention-days: 7
```

---

### package.json Scripts

Add these scripts to `package.json`:

```json
{
  "scripts": {
    "dev": "next dev --turbopack",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "type-check": "tsc --noEmit",
    "test": "jest",
    "test:watch": "jest --watch",
    "test:coverage": "jest --coverage"
  }
}
```

---

### Sample Test File

```typescript
// src/__tests__/example.test.tsx
import { render, screen } from '@testing-library/react'

// Simple component for testing setup verification
function TestComponent({ message }: { message: string }) {
  return <div role="alert">{message}</div>
}

describe('Testing Setup', () => {
  it('renders correctly', () => {
    render(<TestComponent message="Hello Test" />)
    expect(screen.getByRole('alert')).toHaveTextContent('Hello Test')
  })

  it('jest-dom matchers work', () => {
    render(<TestComponent message="Visible" />)
    expect(screen.getByRole('alert')).toBeInTheDocument()
    expect(screen.getByRole('alert')).toBeVisible()
  })
})
```

---

### Branch Protection Rules (Manual Setup)

After CI is working, configure in GitHub repo settings:

1. Go to **Settings > Branches > Add rule**
2. Branch name pattern: `main`
3. Enable:
   - [x] Require a pull request before merging
   - [x] Require status checks to pass
   - [x] Require branches to be up to date
4. Select required checks:
   - `quality` (from CI workflow)

---

### NFR Compliance

From Architecture Document:

| NFR | Requirement | Implementation |
|-----|-------------|----------------|
| NFR-T1 | Unit test >80% coverage | Jest coverage threshold |
| NFR-T5 | CI/CD gate | GitHub Actions required checks |

---

### Previous Story Context

**Dependencies:**
- Story 1.1: Project initialized with ESLint, TypeScript
- Story 1.2: Prisma setup (tests can use Prisma if needed)
- Story 1.3: Theme configured (components available for testing)

---

### File Structure After This Story

```
.github/
└── workflows/
    └── ci.yml              # NEW: GitHub Actions workflow

src/
├── __tests__/              # NEW: Test directory
│   └── example.test.tsx    # NEW: Sample test
└── ...

jest.config.ts              # NEW: Jest configuration
jest.setup.ts               # NEW: Testing-library setup
package.json                # UPDATED: test scripts
```

---

### Verification Steps

1. **Local Testing:**
```bash
npm test
# Should pass sample test

npm run test:coverage
# Should show coverage report
```

2. **CI Testing:**
```bash
git checkout -b test/ci-setup
git add .
git commit -m "Add CI/CD pipeline"
git push -u origin test/ci-setup
# Create PR → Watch Actions run
```

3. **Failure Test:**
```bash
# Temporarily break something
# Push → Verify CI fails
# Fix → Verify CI passes
```

---

### Common Issues & Solutions

| Issue | Solution |
|-------|----------|
| "Cannot find module" in tests | Check `moduleNameMapper` in jest.config |
| ESM/CJS conflicts | Use `next/jest` preset (handles automatically) |
| CSS import errors | next/jest handles automatically |
| Tests timeout | Increase timeout or check async operations |
| Coverage too low | Add more tests or adjust thresholds initially |

---

### References

- [Source: docs/architecture.md#Infrastructure & Deployment]
- [Source: docs/epics.md#Story 1.4: CI/CD Pipeline Setup]
- [Source: Next.js Testing](https://nextjs.org/docs/app/building-your-application/testing/jest)
- [Source: GitHub Actions](https://docs.github.com/en/actions)

---

## Dev Agent Record

### Context Reference
- Sprint Status: docs/sprint-artifacts/sprint-status.yaml
- Epic File: docs/epics.md
- Previous Stories: 1-1, 1-2, 1-3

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
- [x] Complete Jest config provided
- [x] Complete GitHub Actions workflow provided
- [x] Sample test included
- [x] Coverage thresholds defined
- [x] Dependencies identified (Story 1.1)
- [x] NFR compliance documented

Post-development validation:
- [ ] All acceptance criteria met
- [ ] `npm test` passes locally
- [ ] CI workflow runs successfully
- [ ] Coverage report generated
- [ ] Branch protection configured
- [ ] Code committed to git
