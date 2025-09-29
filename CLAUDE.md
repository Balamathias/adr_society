# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is the ADR Society website for Ahmadu Bello University, Zaria - a Next.js 15 application showcasing the Alternative Dispute Resolution Society with information about the organization, events, executives, and gallery.

## Development Commands

```bash
# Start development server with Turbopack
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

The dev server runs on http://localhost:3000 and uses Turbopack for fast refresh.

## Architecture

### Tech Stack
- **Framework**: Next.js 15 (App Router)
- **React**: v19
- **Styling**: Tailwind CSS with shadcn/ui components (New York style)
- **Animations**: Framer Motion
- **UI Components**: Radix UI primitives
- **Package Manager**: pnpm (evidenced by pnpm-lock.yaml)

### Project Structure

```
src/
├── app/                      # Next.js App Router
│   ├── layout.tsx           # Root layout with Inter font and metadata
│   ├── page.tsx             # Home page (section-based layout)
│   └── gallery/page.tsx     # Gallery page
├── components/
│   ├── ui/                  # shadcn/ui components (button, dialog, carousel, etc.)
│   ├── sections/            # Page sections (Features, Mission, Executives, Events, Testimonials, CTA, Footer, Gallery)
│   ├── home/                # Home-specific components (hero, image-grid)
│   ├── site-header.tsx      # Main header with scroll detection and path-based theming
│   ├── mobile-nav.tsx       # Mobile navigation
│   └── ...                  # Other shared components
└── lib/
    └── utils.ts             # Utility functions (cn helper, etc.)
```

### Key Patterns

1. **Component Organization**: UI components are separated from page sections. The home page (src/app/page.tsx) is composed of section components imported from `src/components/sections/`.

2. **Path Aliases**: The project uses `@/` as an alias for `src/` directory (configured in tsconfig.json and components.json).

3. **shadcn/ui Integration**: UI components follow shadcn/ui conventions with "New York" style variant. Config is in components.json. Icon library is Lucide React.

4. **Client Components**: Most interactive components use "use client" directive due to Framer Motion animations and interactive features.

5. **Header Theming**: The site header (SiteHeader) dynamically adjusts text color based on:
   - Current pathname (light background pages use dark text)
   - Scroll position (scrolled state triggers dark text on light background)

6. **Styling**: Tailwind with CSS variables for theming (zinc base color), using `cn()` utility from `src/lib/utils.ts` for conditional classes.

## Component System

The project uses shadcn/ui components located in `src/components/ui/`. When adding new shadcn components, they should be added to this directory following the existing pattern.

## ESLint Configuration

The project uses a custom ESLint setup (eslint.config.mjs) with Next.js configuration.
- You are going to create an ultra-modern liquid glass-like UI for this project which should feature minimal text sizes and padding on mobile, sleek animations with framer motion and best practices