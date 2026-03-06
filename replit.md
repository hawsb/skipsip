# SkipSip – Replit Project Guide

## Overview

SkipSip is a **pre-launch landing page** for a mobile drink-ordering app that lets customers skip bar/venue wait times by ordering ahead. The site is currently in "coming soon" mode targeting Davis, CA.

Key goals of this codebase:
- Present a polished marketing landing page with animations and branded SkipSip logo
- Host an interactive demo (`/demo.html`) on a dedicated full-screen, mobile-friendly `/demo` route
- Show a phone preview on the landing page that links to the demo

The app is a standard fullstack TypeScript monorepo: React SPA frontend + Express backend, sharing types and schema via a `shared/` directory.

---

## User Preferences

Preferred communication style: Simple, everyday language.
- No email signups or waitlist forms
- Demo should be on its own page for mobile-friendly display, not embedded on the landing page
- SkipSip logo styled with Playfair Display italic: "Skip" in coral (#D4836D), "Sip" in cream (#F5EDD0)

---

## System Architecture

### Frontend (`client/`)

- **Framework:** React 18 with TypeScript, built by Vite
- **Routing:** `wouter` (lightweight client-side router)
  - `/` → `Home` – landing page with hero, phone preview, features section
  - `/demo` → `Demo` – fullscreen iframe wrapper for `demo.html`, mobile-optimized
  - `*` → `NotFound`
- **Styling:** Tailwind CSS with CSS variables for theming. Dark green/gold/cream color palette defined in `index.css` and extended in `tailwind.config.ts`. Custom fonts loaded from Google Fonts (Outfit, Plus Jakarta Sans, Playfair Display)
- **UI Components:** shadcn/ui (New York style) – full suite of Radix UI primitives wrapped with Tailwind classes, located in `client/src/components/ui/`
- **Animations:** Framer Motion for scroll-triggered and entrance animations on the landing page
- **Data Fetching:** TanStack Query (`@tanstack/react-query`) with a custom `apiRequest` helper in `lib/queryClient.ts`
- **Branding:** SkipSip logo uses `.skipsip-logo` CSS class (Playfair Display italic 900), `.skipsip-skip` (coral #D4836D), `.skipsip-sip` (cream #F5EDD0)

### Backend (`server/`)

- **Framework:** Express 5
- **Entry point:** `server/index.ts` → creates HTTP server → calls `registerRoutes` → serves static files or Vite dev middleware
- **Storage pattern:** `IStorage` interface implemented by `DatabaseStorage` class
- **Static serving:** In production, serves `dist/public/` (Vite build output). In development, Vite middleware is used with HMR over the same HTTP server

### Shared (`shared/`)

- **Schema:** `shared/schema.ts` defines the Drizzle ORM table (`waitlist`) and Zod-validated insert schema
- **API contract:** `shared/routes.ts` defines typed API route descriptors

### Database

- **ORM:** Drizzle ORM with PostgreSQL dialect
- **Connection:** `server/db.ts` uses `pg.Pool` with `DATABASE_URL` env var

### Build System

- **Client:** Vite bundles to `dist/public/`
- **Server:** esbuild bundles `server/index.ts` to `dist/index.cjs`

### Path Aliases
| Alias | Resolves to |
|---|---|
| `@/*` | `client/src/*` |
| `@shared/*` | `shared/*` |
| `@assets/*` | `attached_assets/*` |

---

## Key Files

| File | Purpose |
|---|---|
| `client/src/pages/Home.tsx` | Landing page with hero, phone preview, features |
| `client/src/pages/Demo.tsx` | Full-screen mobile-friendly demo page |
| `client/src/components/FeatureCard.tsx` | Feature card component for landing page |
| `client/src/index.css` | Theme variables, SkipSip logo styles, demo page styles |
| `client/public/demo.html` | Self-contained interactive demo (vanilla HTML/JS/CSS) |

### Interactive Demo
- `client/public/demo.html` is a **self-contained static HTML file** (vanilla JS/CSS, no React) that simulates the SkipSip mobile app UI. Served as a static asset, embedded via iframe on `/demo` route.
- On the landing page, a non-interactive preview (pointer-events-none iframe) in a phone mockup links to `/demo`
- The `/demo` page loads iframe with `?mode=demo` — hides status bar, skips to signup screen, bypasses field validation
- Phone shell always shows rounded corners, border, notch, and home indicator (no media query gating)
- Landing screen logo uses `cocktail_1.png` (icon) and `logo_text.png` (wordmark) from `client/public/`
- Inner screens have compact `logo_text.png` in headers (class `.header-logo`, 90px wide)
- Status bar uses unicode signal (▂▄▆) and battery (▮▮▮) instead of emoji
- Payment screen toggles card fields vs wallet auth message based on selected method (Apple Pay/Google Pay/Card)
- Order numbers are randomized 3-digit values per transaction
- Processing screen shows cycling status messages and SkipSip branding
- Ready screen includes star rating widget and footer logo
