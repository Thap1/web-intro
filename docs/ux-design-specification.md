---
stepsCompleted: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13]
inputDocuments:
  - docs/prd.md
workflowType: 'ux-design'
lastStep: 14
status: complete
project_name: 'Portfolio Lê Huyền'
user_name: 'Thaph'
date: '2025-12-07'
---

# UX Design Specification - Portfolio Lê Huyền

**Author:** Thaph
**Date:** 2025-12-07

---

## Executive Summary

### Project Vision

Portfolio Lê Huyền là một website cá nhân được xây dựng để giới thiệu bản thân và kinh nghiệm làm việc của Lê Huyền - Senior Tester với 5+ năm kinh nghiệm - nhằm phục vụ mục đích phỏng vấn xin việc.

**Điểm độc đáo:** Portfolio không chỉ là sản phẩm giới thiệu mà còn là **bằng chứng năng lực testing** - toàn bộ codebase có Test Cases documentation, Unit Tests (>80% coverage), và E2E Automation Playwright. Đây là yếu tố khác biệt hóa cạnh tranh khi 90% Tester chỉ có CV PDF.

### Target Users

| User Persona | Mô tả | Nhu cầu chính | Success Metric |
|--------------|-------|---------------|----------------|
| **Minh Anh** (HR Manager) | HR tại fintech, mệt mỏi với CV chung chung, cần đánh giá thực lực | Hiểu profile trong 30 giây, liên hệ trong 2 clicks | Gửi lời mời phỏng vấn trong < 2 phút |
| **Tuấn** (Technical Recruiter) | Agency recruiter, cần proof technical skills | Xem code thực tế, test coverage, GitHub repo | Chụp screenshot portfolio gửi client |
| **Lê Huyền** (Admin) | Chủ sở hữu portfolio, tự quản lý content | CRUD nhanh, preview trước publish, mobile-friendly | Cập nhật project mới trong < 5 phút |

### Key Design Challenges

1. **First Impression Critical**: Recruiters quyết định trong 30 giây đầu - Hero section phải tạo ấn tượng ngay lập tức với thông tin key rõ ràng
2. **Dual Audience Balance**: Cân bằng giữa HR (cần overview nhanh, dễ scan) và Technical Recruiter (cần proof chi tiết, drill-down capability)
3. **Mobile Admin Experience**: Admin cần fix content gấp trên điện thoại giữa meeting - admin interface phải responsive và touch-friendly hoàn hảo
4. **Trust Signal Display**: Thể hiện test coverage, code quality một cách tự nhiên mà không "khoe khoang" - integrated vào design

### Design Opportunities

1. **"Self-Proving Portfolio"**: Portfolio là showcase năng lực testing - hiển thị test badge, CI/CD status ngay trên trang như living proof
2. **Storytelling UX**: Biến mỗi project thành case study với metrics thực tế (vd: "Giảm 40% bug escaped to production")
3. **Quick-Scan Layout**: Design pattern cho phép HR scan nhanh toàn bộ trong 30 giây, Technical Recruiter drill-down chi tiết khi cần
4. **Instant Credibility**: GitHub link prominent, live test results visible - không cần claim, chỉ cần show

## Core User Experience

### Defining Experience

| User | Core Action | Frequency | Must Be Effortless |
|------|-------------|-----------|---------------------|
| **Recruiter** | Scan portfolio → Đánh giá → Liên hệ | 1 lần/visit | Toàn bộ flow < 2 phút |
| **Admin** | Login → Edit content → Publish | Vài lần/tháng | Cập nhật < 5 phút |

**THE ONE THING:** Recruiter phải "get it" trong 30 giây đầu tiên - ai là người này, họ làm gì, và tại sao nên liên hệ.

### Platform Strategy

| Aspect | Decision | Rationale |
|--------|----------|-----------|
| **Platform** | Web (SPA) | Recruiters truy cập từ LinkedIn/CV link |
| **Primary Device** | Mobile + Desktop | HR xem trên điện thoại, Tech Recruiter xem trên laptop |
| **Input** | Touch + Mouse/Keyboard | Mobile-first design, keyboard accessible |
| **Offline** | Không cần | Always online context |
| **Special** | Fast loading, SEO-friendly | Được share link, cần load nhanh |

### Effortless Interactions

Những gì phải "zero friction":

1. **Scroll & Scan** - One-page flow, không cần click để xem overview
2. **Contact Access** - Email/phone visible ngay, 1-click copy
3. **Project Drill-down** - Click để xem chi tiết, không cần navigate away
4. **Admin Quick Edit** - Inline editing cảm giác, không cần nhiều bước
5. **Mobile Admin** - Touch-friendly buttons (min 44px), no pinch-zoom needed

### Critical Success Moments

| Moment | User | Success Criteria | Failure Impact |
|--------|------|------------------|----------------|
| **First Load** | Recruiter | Hero renders < 1.5s với ảnh + tên + title | Bounce ngay lập tức |
| **The "Aha"** | Recruiter | Thấy test badge/GitHub link → "This person codes" | Bị coi như Tester thường |
| **Contact Decision** | Recruiter | Tìm thấy email trong 2 clicks | Bỏ qua, tìm ứng viên khác |
| **Quick Fix** | Admin | Edit typo trong < 1 phút trên mobile | Embarrassment kéo dài |
| **Add Project** | Admin | Thêm project mới với preview trong < 5 phút | Không update portfolio |

### Experience Principles

1. **"30-Second Story"** - Mọi thứ quan trọng phải communicate được trong 30 giây đầu, không cần scroll
2. **"Show, Don't Tell"** - Test coverage badge, GitHub link, metrics thực tế - không claim, chỉ proof
3. **"Progressive Disclosure"** - Overview cho HR, drill-down cho Technical - cả hai đều happy
4. **"Admin = User"** - Admin interface phải delightful như public site, không phải afterthought

## Desired Emotional Response

### Primary Emotional Goals

| User | Cảm xúc mong muốn | Trigger |
|------|-------------------|---------|
| **Recruiter (HR)** | **Impressed + Relieved** | "Cuối cùng cũng tìm được ứng viên có proof thực sự" |
| **Recruiter (Tech)** | **Surprised + Confident** | "Wow, người này thực sự biết code - tôi có thể recommend cho client" |
| **Admin** | **Empowered + Proud** | "Portfolio của mình professional và mình control hoàn toàn" |

### Emotional Journey Mapping

| Stage | Recruiter | Admin |
|-------|-----------|-------|
| **First Discover** | Curious → Impressed (Hero gây ấn tượng ngay) | Proud (Nhìn thấy portfolio mình đẹp) |
| **Core Experience** | Confident → Excited (Tìm thấy proof cần tìm) | In Control (CRUD dễ dàng) |
| **Task Complete** | Relieved + Decisive (Quyết định liên hệ) | Satisfied (Content updated thành công) |
| **Something Wrong** | Patient (Clear error messages) | Calm (Không mất data, có preview) |
| **Return Visit** | Familiar + Efficient | Quick + Confident |

### Micro-Emotions

| Cảm xúc tích cực (Muốn tạo) | Cảm xúc tiêu cực (Tránh) |
|----------------------------|--------------------------|
| **Confidence** - "Tôi biết người này làm được gì" | **Confusion** - "Trang này về gì vậy?" |
| **Trust** - "Proof thực tế, không phải nói suông" | **Skepticism** - "Có thật không đây?" |
| **Accomplishment** - "Tìm được ứng viên tốt" | **Frustration** - "Không tìm được contact" |
| **Delight** - "Portfolio này khác biệt" | **Boredom** - "Lại một CV PDF nữa" |

### Design Implications

| Emotion | UX Design Approach |
|---------|-------------------|
| **Impressed (30s)** | Hero section với visual impact, clear hierarchy, professional photo |
| **Confident (Trust)** | Live badges (test coverage, CI status), GitHub links, real metrics |
| **Relieved (Easy)** | Contact visible everywhere, 1-click copy, sticky CTA |
| **Empowered (Admin)** | Intuitive dashboard, preview before publish, success confirmations |
| **Calm (Error)** | Friendly error messages, auto-save, undo capability |

### Emotional Design Principles

1. **"Proof Over Promise"** - Mọi claim đều có bằng chứng visible (badge, link, metric)
2. **"Respectful of Time"** - Không bắt user dig deep để tìm thông tin cơ bản
3. **"Celebrate Success"** - Micro-interactions khi admin save, publish thành công
4. **"Fail Gracefully"** - Errors không scary, có hướng dẫn rõ ràng
5. **"Professional Warmth"** - Professional nhưng không cold - có personality của Lê Huyền

## UX Pattern Analysis & Inspiration

### Inspiring Products Analysis

| Product | Điểm mạnh UX | Áp dụng cho Portfolio |
|---------|--------------|----------------------|
| **Brittany Chiang's Portfolio** | Clean hero, smooth scroll, project cards với hover effects | Hero section, project showcase |
| **GitHub Profile Page** | Contribution graph, pinned repos, clear stats display | Test coverage badge, activity proof |
| **Notion** | Minimal admin UI, inline editing, instant preview | Admin dashboard experience |
| **Linear** | Fast, keyboard shortcuts, clean data tables | Admin CRUD interface |
| **Stripe Docs** | Clean typography, scannable sections, code blocks | Skills & Experience presentation |

### Transferable UX Patterns

**Navigation Patterns:**

| Pattern | Source | Apply To |
|---------|--------|----------|
| Sticky nav với section highlighting | Brittany Chiang | Main navigation - biết đang ở section nào |
| Smooth scroll to sections | Many portfolios | One-page navigation experience |
| Breadcrumb in admin | Notion | Admin dashboard navigation |

**Interaction Patterns:**

| Pattern | Source | Apply To |
|---------|--------|----------|
| Hover card expand | GitHub | Project cards - preview chi tiết |
| Copy to clipboard với feedback | Stripe | Contact info (email, phone) |
| Inline editing | Notion | Admin quick edit |
| Optimistic UI updates | Linear | Admin save/publish - feel instant |

**Visual Patterns:**

| Pattern | Source | Apply To |
|---------|--------|----------|
| Badge/Pill components | GitHub | Skills tags, test coverage |
| Progress indicators | GitHub | Skill proficiency levels |
| Card-based layout | Modern portfolios | Projects, Experience sections |
| Subtle animations | Framer sites | Section transitions, micro-interactions |

### Anti-Patterns to Avoid

| Anti-Pattern | Vì sao tránh | Thay vào đó |
|--------------|--------------|-------------|
| Parallax overload | Gây distraction, slow loading | Subtle scroll animations |
| Auto-playing video | Annoying, tăng load time | Static hero với optional video |
| Hidden navigation | Recruiters cần scan nhanh | Always visible nav |
| Complex admin forms | Admin cần quick edit | Simple forms, inline editing |
| No feedback on actions | User không biết action thành công | Toast notifications, animations |
| Too much animation | Unprofessional, distracting | Purposeful micro-interactions |

### Design Inspiration Strategy

**ADOPT (Áp dụng nguyên bản):**
- Sticky navigation với active section highlight
- Card-based project showcase với hover preview
- Copy-to-clipboard cho contact info
- Badge components cho skills và metrics

**ADAPT (Điều chỉnh cho phù hợp):**
- GitHub contribution graph → Test coverage visualization
- Notion inline edit → Simplified admin quick edit
- Linear tables → Admin content management

**AVOID (Không dùng):**
- Heavy animations/parallax
- Multi-page portfolio (keep SPA)
- Complex onboarding for admin
- Generic template look

## Design System Foundation

### Design System Choice

**Selected: shadcn/ui + Tailwind CSS**

| Factor | Analysis | Impact |
|--------|----------|--------|
| Tech Stack | Next.js 14 + Tailwind (PRD định sẵn) | shadcn/ui perfect fit |
| Timeline | MVP cần ship nhanh | Pre-built components save time |
| Uniqueness | Portfolio cần look professional, không generic | shadcn/ui highly customizable |
| Team Size | 1 developer | Need proven patterns, not reinvent |
| Admin Dashboard | CRUD interface needed | shadcn/ui has Tables, Forms, Dialogs |
| Testing Focus | QA portfolio - code quality matters | shadcn/ui = clean, testable code |

### Rationale for Selection

1. **Perfect Tech Fit**: shadcn/ui designed specifically for Next.js + Tailwind stack
2. **Copy-Paste Philosophy**: Own your components, no heavy dependencies
3. **Beautiful Defaults**: Professional look out-of-box, highly customizable
4. **Accessibility Built-in**: WCAG compliant components (Radix UI primitives)
5. **Developer Experience**: Excellent docs, active community, TypeScript support

### Implementation Approach

**Core Components Needed:**

| Category | Components | shadcn/ui Available |
|----------|------------|---------------------|
| Layout | Container, Section, Card | Card, custom sections |
| Navigation | Navbar, MobileMenu, Footer | Custom + Sheet for mobile |
| Typography | Headings, Body, Links | Base styles + custom |
| Forms (Admin) | Input, Textarea, Select, Button | Full form components |
| Feedback | Toast, Dialog, Badge | All available |
| Data Display | Table, List, Timeline | Table, custom timeline |

### Customization Strategy

**Approach:**
```
shadcn/ui base components
        ↓
Tailwind theming (colors, spacing, fonts)
        ↓
Custom composite components (Hero, ProjectCard, SkillBadge)
        ↓
Portfolio-specific styling
```

**Design Tokens Plan:**

| Token Category | Purpose | Example Values |
|----------------|---------|----------------|
| Colors | Brand palette | Primary, Secondary, Accent, Neutral |
| Typography | Font scales | Display, Heading, Body, Caption |
| Spacing | Consistent gaps | xs(4px), sm(8px), md(16px), lg(24px), xl(32px) |
| Radius | Border rounding | none, sm(4px), md(8px), lg(12px), full |
| Shadows | Depth/elevation | sm, md, lg |

## Defining Core Experience

### The Defining Experience

**For Recruiters:**
> **"Nhìn vào và BIẾT ngay người này khác biệt - trong 30 giây"**

Khoảnh khắc "Aha!" khi recruiter thấy test badge, GitHub link, và nghĩ: *"Đây không phải Tester bình thường - người này thực sự code."*

**For Admin:**
> **"Edit → Preview → Live - như magic"**

Cảm giác control tuyệt đối: thay đổi content và thấy ngay kết quả.

### User Mental Model

| User | Current Solution | Pain Point | Our Solution |
|------|------------------|------------|--------------|
| Recruiter | Review CV PDF | Không verify được claims | Portfolio với live proof |
| Admin | Ask developer để update | Phụ thuộc, chậm | Self-service CRUD |

### Success Criteria

**Recruiter:** Instant Recognition (<3s) → Credibility Signal (<10s) → Contact Intent (<2min) → Action (<3min)

**Admin:** Quick Access (<30s) → Edit Flow (<2min) → Preview → Publish with confidence

### Novel vs. Established Patterns

| Aspect | Pattern Type |
|--------|--------------|
| Portfolio Layout | Established (Hero, About, Skills, Projects, Contact) |
| Navigation | Established (Sticky nav, smooth scroll) |
| **Trust Signals** | **Novel** (Live test badges, GitHub integration) |
| Admin CRUD | Established (Standard dashboard) |

### Experience Mechanics

**Recruiter:** Landing → Hero (Photo+Name+Badges) → Scroll sections → Project detail (modal) → Contact action

**Admin:** Login → Dashboard → Section list → Edit form → Preview → Publish → Success toast

## Visual Design Foundation

### Color System - Developer Dark Theme

| Role | Color | Hex | Usage |
|------|-------|-----|-------|
| Background | Slate Dark | `#0f172a` | Main background |
| Surface | Slate | `#1e293b` | Cards, sections |
| Primary | Cyan | `#06b6d4` | CTAs, links, badges |
| Accent | Emerald | `#10b981` | Success, test pass indicators |
| Warning | Amber | `#f59e0b` | Warnings, pending states |
| Error | Red | `#ef4444` | Errors, test failures |
| Text Primary | Slate Light | `#e2e8f0` | Body text |
| Text Muted | Slate Muted | `#64748b` | Secondary text |
| Border | Slate Border | `#334155` | Borders, dividers |

**Rationale:** Dark theme = developer vibe, cyan = tech/modern, emerald = "tests passing" (trust signal)

### Typography System

| Element | Font | Size | Weight | Line Height |
|---------|------|------|--------|-------------|
| Display | Inter | 48-64px | 700 | 1.1 |
| H1 | Inter | 36-48px | 700 | 1.2 |
| H2 | Inter | 24-30px | 600 | 1.3 |
| H3 | Inter | 18-20px | 600 | 1.4 |
| Body | Inter | 16px | 400 | 1.6 |
| Caption | Inter | 14px | 400 | 1.5 |
| Code | JetBrains Mono | 14px | 400 | 1.5 |

**Rationale:** Inter = modern, highly readable; JetBrains Mono = technical credibility

### Spacing & Layout Foundation

**Spacing Scale:**

| Token | Value | Usage |
|-------|-------|-------|
| `space-xs` | 4px | Inline elements |
| `space-sm` | 8px | Tight gaps |
| `space-md` | 16px | Standard gaps |
| `space-lg` | 24px | Section padding |
| `space-xl` | 32px | Large gaps |
| `space-2xl` | 48px | Section separators |
| `space-3xl` | 64px | Hero spacing |

**Layout Grid:**
- Max width: 1280px (centered)
- Section padding: 64px vertical (desktop), 32px (mobile)
- Card grid: 1 col (mobile) → 2 col (tablet) → 3 col (desktop)

### Accessibility Considerations

| Requirement | Target | Implementation |
|-------------|--------|----------------|
| Color Contrast | 4.5:1 minimum | All text meets WCAG AA |
| Focus States | Visible | 2px cyan ring on focus |
| Font Size | 16px minimum | Body text readable |
| Touch Targets | 44px minimum | Mobile buttons |
| Reduced Motion | Respect preference | `prefers-reduced-motion` support |

## Design Direction Decision

### Chosen Direction: "Clean Modern"

**Rationale:** Professional cho HR, technical badges cho tech recruiters. Card-based = responsive-friendly. Dark theme + test badges = differentiation.

### Hero Layout
```
[Photo]  Lê Huyền | Senior Tester · 5+ Years | [85% Coverage] [GitHub] | [Contact Me]
```

### Key Elements
- Hero: photo (left) + text + badges (right)
- Sticky nav với section highlighting
- Card-based sections với hover effects
- Modal for project details
- Admin dashboard matching public style

## User Journey Flows

### Journey 1: HR Discovery (Minh Anh)
**Goal:** Tìm và đánh giá ứng viên trong < 2 phút

`Click CV link → Hero (<1.5s) → Impressed? → Scroll sections → View Skills/Projects → Find Contact → Copy email → Send invite`

### Journey 2: Technical Evaluation (Tuấn)
**Goal:** Verify technical skills, share với client

`Open portfolio → Scan Hero → Jump to Skills → Check tech badges → Click GitHub → Review repo → Check test coverage → Screenshot → Share with client`

### Journey 3: Admin Add Project (Lê Huyền)
**Goal:** Thêm project mới trong < 5 phút

`/admin → Login → Dashboard → Projects → Add New → Fill form → Upload image → Preview → Publish → Success toast → Verify live`

### Journey 4: Admin Quick Fix (Lê Huyền)
**Goal:** Sửa typo trong < 1 phút trên mobile

`/admin (mobile) → Auto-login → Dashboard → Tap section → Edit → Fix typo → Save → Toast → Verify live`

### Journey Patterns

| Pattern | Usage |
|---------|-------|
| Quick Scan | Card layout, badges, minimal text |
| Drill Down | Modal/overlay for details |
| Quick Action | 1-click với feedback toast |
| Progressive Form | Simple fields, optional advanced |
| Confirm Before Commit | Preview before publish |

### Flow Optimization Principles
1. Contact trong 2 clicks, edit trong 3 taps
2. Always show loading states, success toasts
3. Error messages friendly, retry options clear
4. Mobile admin = first class citizen
5. Preview trước publish, live verification

## Component Strategy

### shadcn/ui Components
Button, Card, Badge, Input, Dialog, Toast, Table, Sheet, Avatar, Skeleton

### Custom Components (P0-MVP)
- **HeroSection**: Photo + Name + Title + Badges + CTA
- **ProjectCard**: Title, Desc, Tech badges, Metrics, hover preview
- **SkillBadge**: Icon + Name + proficiency level
- **TestCoverageBadge**: Live % với color states (green/amber/red)
- **ContactCard**: Info với copy buttons

### Implementation Roadmap
**Phase 1:** HeroSection, ProjectCard, SkillBadge, TestCoverageBadge, ContactCard
**Phase 2:** AdminSidebar, DataTable, FormFields
**Phase 3:** TimelineItem, AnimatedSection

## UX Consistency Patterns

### Button Hierarchy
Primary (cyan bg, max 1/view) → Secondary (border) → Ghost (text) → Danger (red, confirm)

### Feedback Patterns
Success (emerald, 3s) | Error (red, manual) | Warning (amber, manual) | Info (cyan, 5s)

### Form Patterns
Labels above, validation on blur, auto-save drafts, preview before publish

### Navigation
Sticky nav + blur, active section highlight, smooth scroll, mobile sheet

### Modal/Loading
Focus trap, close via X/backdrop/Escape, skeleton loading, friendly empty states

## Responsive Design & Accessibility

### Responsive Strategy (Mobile-First)
- **Mobile (320-767px)**: Single column, stacked hero, hamburger nav
- **Tablet (768-1023px)**: 2-column cards, side-by-side hero
- **Desktop (1024px+)**: 3-column cards, full hero, hover effects

### Breakpoints
`sm: 640px` | `md: 768px` | `lg: 1024px` | `xl: 1280px`

### Accessibility (WCAG 2.1 AA)
- Color contrast 4.5:1 text, 3:1 UI
- Keyboard navigation, skip links, focus visible
- Semantic HTML, ARIA labels, alt text
- Touch targets min 44x44px
- `prefers-reduced-motion` support

### Testing Strategy
- Chrome DevTools + real devices
- axe DevTools (automated a11y)
- Keyboard-only navigation
- VoiceOver testing

