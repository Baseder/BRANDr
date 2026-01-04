# Branderex Website

## Overview

Branderex is a high-end, conversion-focused marketing website for a digital agency established in 2014. The site showcases three core service pillars: Development, Hosting, and Promotion. Built with a modern Tech-Noir aesthetic featuring dark backgrounds, elevated cards, and electric blue accents (#3b82f6). The design emphasizes "Structural Integrity. Algorithmic Performance." with a focus on SEO-optimized semantic HTML structure and premium visual spacing.

## Recent Changes (January 2026)
- Implemented complete landing page with Hero, Ecosystem (3-pillar Bento Grid), Philosophy, Trust Bar, and Contact sections
- Added Framer Motion scroll animations for reveal effects
- Integrated contact form with full validation and API endpoint
- Configured Tech-Noir color palette in CSS custom properties
- Added Space Grotesk display font for headings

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
    pages/          # Route components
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

### Design System
- **Typography**: Inter (body), Space Grotesk (display headings)
- **Color Mode**: Dark mode by default (class-based)
- **Spacing**: Generous padding (py-32 for sections) following Bento Grid layout
- **Border Radius**: Custom values (lg: 9px, md: 6px, sm: 3px)

## External Dependencies

### Database
- **ORM**: Drizzle ORM configured for PostgreSQL
- **Schema Location**: shared/schema.ts
- **Migrations**: ./migrations directory via drizzle-kit
- **Current State**: Uses in-memory storage; DATABASE_URL environment variable required for PostgreSQL

### Third-Party Services
- None currently integrated

### Key NPM Packages
- **UI**: @radix-ui/* primitives, class-variance-authority, lucide-react icons
- **Data**: @tanstack/react-query, drizzle-orm, zod
- **Forms**: react-hook-form, @hookform/resolvers
- **Animation**: framer-motion
- **Session**: connect-pg-simple, express-session (configured but using memory store)