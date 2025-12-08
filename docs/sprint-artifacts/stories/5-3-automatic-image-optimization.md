# Story 5.3: Automatic Image Optimization

**Status:** ready-for-dev
**Epic:** 5 - Media & Quality Features
**Story Key:** 5-3-automatic-image-optimization
**Created:** 2025-12-08

---

## Story

As a **system**,
I want to **automatically optimize uploaded images**,
so that **the portfolio loads fast**.

---

## Acceptance Criteria

### AC1: Next.js Image Optimization
**Given** an image URL is stored
**When** it's displayed on the portfolio
**Then**:
- [ ] next/image component used
- [ ] Automatic WebP/AVIF conversion
- [ ] Responsive sizes generated
- [ ] Lazy loading enabled

### AC2: Blur Placeholder
**Given** an image is loading
**When** the page renders
**Then**:
- [ ] Blur placeholder shown
- [ ] Smooth transition to full image
- [ ] No layout shift (CLS < 0.1)

### AC3: Responsive Images
**Given** the portfolio is viewed on different devices
**When** images are loaded
**Then**:
- [ ] Appropriate size served per viewport
- [ ] srcset generated automatically
- [ ] Mobile gets smaller images

### AC4: Image Quality
**Given** images are optimized
**When** viewing on the portfolio
**Then**:
- [ ] Visual quality maintained
- [ ] File size significantly reduced
- [ ] Fast load times (LCP < 2.5s)

---

## Tasks / Subtasks

- [ ] **Task 1: Configure Next.js Image**
  - [ ] 1.1 Add UploadThing domain to next.config.ts
  - [ ] 1.2 Configure image optimization settings

- [ ] **Task 2: Update Portfolio Components**
  - [ ] 2.1 Use next/image in HeroSection (profile photo)
  - [ ] 2.2 Use next/image in ProjectCard
  - [ ] 2.3 Add blur placeholders

- [ ] **Task 3: Generate Blur Data URLs**
  - [ ] 3.1 Create blur placeholder utility
  - [ ] 3.2 Generate on upload or build time

- [ ] **Task 4: Optimize Existing Images**
  - [ ] 4.1 Add sizes prop for responsive
  - [ ] 4.2 Set priority for above-fold images
  - [ ] 4.3 Lazy load below-fold images

- [ ] **Task 5: Performance Testing**
  - [ ] 5.1 Run Lighthouse audit
  - [ ] 5.2 Verify LCP < 2.5s
  - [ ] 5.3 Verify CLS < 0.1

---

## Dev Notes

### Implementation Code

**Step 1: Configure Next.js - `next.config.ts`:**
```typescript
import type { NextConfig } from "next"

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "utfs.io", // UploadThing domain
        pathname: "/f/**",
      },
    ],
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },
}

export default nextConfig
```

**Step 2: Profile Image in HeroSection:**
```typescript
// src/components/portfolio/HeroSection.tsx
import Image from "next/image"

interface HeroSectionProps {
  profileImageUrl?: string
  name: string
  title: string
}

export function HeroSection({ profileImageUrl, name, title }: HeroSectionProps) {
  return (
    <section className="...">
      {profileImageUrl && (
        <div className="relative w-32 h-32 md:w-48 md:h-48 rounded-full overflow-hidden">
          <Image
            src={profileImageUrl}
            alt={name}
            fill
            sizes="(max-width: 768px) 128px, 192px"
            className="object-cover"
            priority // Above fold - load immediately
            placeholder="blur"
            blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ..."
          />
        </div>
      )}
      {/* ... rest of hero */}
    </section>
  )
}
```

**Step 3: Project Card with Optimized Image:**
```typescript
// src/components/portfolio/ProjectCard.tsx
import Image from "next/image"

interface ProjectCardProps {
  title: string
  description: string
  imageUrl?: string
  // ...
}

export function ProjectCard({ title, description, imageUrl }: ProjectCardProps) {
  return (
    <article className="...">
      {imageUrl && (
        <div className="relative aspect-video overflow-hidden rounded-t-lg">
          <Image
            src={imageUrl}
            alt={title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform hover:scale-105"
            loading="lazy" // Below fold - lazy load
            placeholder="blur"
            blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQ..."
          />
        </div>
      )}
      {/* ... rest of card */}
    </article>
  )
}
```

**Step 4: Generate Blur Placeholder Utility:**
```typescript
// src/lib/image-utils.ts

// Simple solid color placeholder
export function getPlaceholderDataURL(color: string = "#1e293b"): string {
  return `data:image/svg+xml;base64,${Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1 1"><rect fill="${color}" width="1" height="1"/></svg>`
  ).toString("base64")}`
}

// For dynamic blur, consider using plaiceholder library
// npm install plaiceholder sharp
```

**Step 5: Image Component Wrapper:**
```typescript
// src/components/ui/optimized-image.tsx
"use client"

import Image, { ImageProps } from "next/image"
import { useState } from "react"
import { cn } from "@/lib/utils"
import { Skeleton } from "@/components/ui/skeleton"

interface OptimizedImageProps extends Omit<ImageProps, "onLoadingComplete"> {
  fallback?: React.ReactNode
}

export function OptimizedImage({
  className,
  fallback,
  ...props
}: OptimizedImageProps) {
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(false)

  if (error && fallback) {
    return <>{fallback}</>
  }

  return (
    <div className={cn("relative overflow-hidden", className)}>
      {isLoading && (
        <Skeleton className="absolute inset-0" />
      )}
      <Image
        {...props}
        className={cn(
          "transition-opacity duration-300",
          isLoading ? "opacity-0" : "opacity-100",
          props.className
        )}
        onLoad={() => setIsLoading(false)}
        onError={() => {
          setIsLoading(false)
          setError(true)
        }}
      />
    </div>
  )
}
```

### Image Optimization Best Practices

| Scenario | Component Config |
|----------|------------------|
| Profile photo (above fold) | `priority`, `placeholder="blur"` |
| Project cards (below fold) | `loading="lazy"`, `placeholder="blur"` |
| Hero background | `priority`, `quality={85}` |
| Thumbnails | `sizes` attribute, smaller widths |

### Performance Targets (from PRD)

| Metric | Target | Implementation |
|--------|--------|----------------|
| LCP | < 2.5s | priority on hero images |
| CLS | < 0.1 | fixed aspect ratios, placeholders |
| Image Format | WebP/AVIF | Next.js auto-converts |

---

## References
- [Source: docs/prd.md#FR24, NFR-P5-P8]
- [Source: docs/architecture.md#Image Storage]
- [Next.js Image Optimization](https://nextjs.org/docs/app/building-your-application/optimizing/images)

---

## Change Log
| Date | Change | Author |
|------|--------|--------|
| 2025-12-08 | Story created | Claude Opus 4.5 |
