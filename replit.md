# Branderex Website

## Overview

Branderex is a professional website for a digital agency founded in 2017 by Alex Brandon. The site showcases web solutions across three core pillars: Development, Hosting, and Marketing. Built with a dark aesthetic featuring black/dark gray backgrounds, off-white (#f8f7f5) alternating sections, and blood-red (#8b0000) accent color. Stats: founded 2017, 8+ years experience, 4,000+ projects, 16 team members.

## Recent Changes (March 2026)
- Major hero redesign: "Your Web Partner on your growth" headline, single blood-red CTA, calligraphic quote
- Services renamed to Solutions site-wide; Marketing card first with Popular badge
- Created About page (/about) with founder story in zigzag layout + team section
- Created Marketing page (/marketing) with detailed service descriptions and platform logos
- Created Reviews page (/reviews) with 13 client screenshot images in masonry layout
- Navigation reordered: About Us → Marketing → Solutions → Reviews → AI Systems → Articles & News → Contact
- Alternating backgrounds: dark for hero/vision/contact, off-white (#f8f7f5) for solutions/guarantee/about/reviews
- Color palette updated: blood-red (#8b0000) primary accent, removed blue (#3b82f6)
- Dancing Script calligraphic font added for quotes
- All stats corrected: 2017 founding, 8+ years, 4,000+ projects

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight client-side routing)
- **Styling**: Tailwind CSS with CSS custom properties for theming
- **UI Components**: shadcn/ui component library (Radix UI primitives)
- **Animations**: Framer Motion for scroll reveal effects
- **State Management**: TanStack React Query for server state
- **Forms**: React Hook Form with Zod validation
- **Build Tool**: Vite with custom path aliases (@/, @shared/, @assets/)

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript (ESM modules)
- **API Pattern**: REST endpoints under /api prefix
- **Validation**: Zod schemas shared between client and server
- **Storage**: In-memory storage class (MemStorage) with interface for future database migration

### Project Structure
```
client/           # React frontend
  src/
    components/ui/  # shadcn/ui components
    pages/          # Route components (home, about, marketing, reviews, guarantee, ai-systems, news)
    hooks/          # Custom React hooks
    lib/            # Utilities and query client
server/           # Express backend
  index.ts        # Entry point with middleware
  routes.ts       # API route definitions
  storage.ts      # Data persistence layer
  static.ts       # Production static file serving
  vite.ts         # Development Vite integration
shared/           # Shared code between client/server
  schema.ts       # Zod schemas and TypeScript types
```

### Pages & Routes
- `/` — Home (hero, solutions, vision, guarantee, contact)
- `/about` — About Us (founder story, team info)
- `/marketing` — Marketing services detail page
- `/reviews` — Client review screenshots
- `/guarantee` — Guarantee & promises
- `/ai-systems` — AI Systems info
- `/news` — Articles & News

### Design System
- **Typography**: Inter (body), Space Grotesk (display headings), Dancing Script (calligraphic quotes)
- **Color Palette**: Black/dark background, off-white (#f8f7f5) alternating sections, blood-red (#8b0000) accents, gray text hierarchy
- **Alternating Backgrounds**: Dark (bg-background) for hero, vision, contact, marketing page; Off-white (#f8f7f5) for solutions, guarantee, about page, reviews page
- **Spacing**: Generous padding (py-32 for sections)
- **Border Radius**: Custom values (lg: 9px, md: 6px, sm: 3px) — sharp rectangular aesthetic
- **Navigation Order**: About Us, Marketing, Solutions, Reviews, AI Systems, Articles & News, Contact

### Key Design Decisions
- Blood-red (#8b0000) replaces blue as primary CTA/accent color
- Purple accent used only for Marketing card in Solutions section
- Single blood-red CTA button on hero ("Start a Project")
- "Branderex" header text is larger (text-2xl md:text-3xl font-black) with "web solutions" subtitle
- WhatsApp link: https://wa.me/18482366764; email: marronic833@gmail.com
- Favicon at /favicon.svg

## External Dependencies

### Database
- **ORM**: Drizzle ORM configured for PostgreSQL
- **Schema Location**: shared/schema.ts
- **Migrations**: ./migrations directory via drizzle-kit
- **Current State**: Uses in-memory storage; DATABASE_URL environment variable required for PostgreSQL

### Third-Party Services
- Resend (email integration, installed)

### Key NPM Packages
- **UI**: @radix-ui/* primitives, class-variance-authority, lucide-react icons, react-icons (platform logos)
- **Data**: @tanstack/react-query, drizzle-orm, zod
- **Forms**: react-hook-form, @hookform/resolvers
- **Animation**: framer-motion
- **Session**: connect-pg-simple, express-session (configured but using memory store)
