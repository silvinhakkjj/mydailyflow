# replit.md

## Overview

DailyFlow is a single-page landing page application for selling a digital habit tracker product (£7.99). The application features a video sales letter (VSL) using Wistia, product showcases via carousel, testimonials, FAQ sections, and checkout integration with Hotmart payment processing. The primary goal is lead capture and conversion tracking through Google Tag Manager.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript, built using Vite
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with shadcn/ui component library (new-york style)
- **State Management**: TanStack Query (React Query) for server state
- **Component Pattern**: Functional components with custom hooks for data fetching

### Backend Architecture
- **Runtime**: Node.js with Express
- **Language**: TypeScript with ESM modules
- **API Design**: Simple REST endpoints defined in `shared/routes.ts` with Zod validation
- **Build System**: esbuild for server bundling, Vite for client bundling

### Data Storage
- **Database**: PostgreSQL via Drizzle ORM
- **Schema Location**: `shared/schema.ts` - shared between client and server
- **Migrations**: Drizzle Kit with `db:push` command for schema sync
- **Current Tables**: `leads` table for tracking checkout clicks and newsletter signups

### Project Structure
```
client/           # React frontend application
  src/
    components/   # UI components including shadcn/ui
    hooks/        # Custom React hooks
    pages/        # Page components (Home, NotFound)
    lib/          # Utilities and query client
server/           # Express backend
  index.ts        # Server entry point
  routes.ts       # API route handlers
  storage.ts      # Database abstraction layer
  db.ts           # Drizzle database connection
shared/           # Shared code between client/server
  schema.ts       # Drizzle database schema
  routes.ts       # API route definitions with Zod schemas
```

### Key Design Decisions
1. **Shared Route Definitions**: API routes are defined once in `shared/routes.ts` with Zod schemas for type-safe validation on both ends
2. **Minimal Backend**: Backend primarily handles lead tracking; payment processing is external (Hotmart)
3. **Analytics First**: GTM dataLayer integration for tracking user interactions before redirecting to checkout

## External Dependencies

### Payment Processing
- **Hotmart**: External checkout at `https://pay.hotmart.com/R103969226T`
- No direct API integration; redirect-based flow with GTM tracking

### Video Hosting
- **Wistia**: Video player for VSL content
- Video ID: `b2artvvu6f`
- Scripts loaded async: `fast.wistia.com/embed/medias/b2artvvu6f.jsonp` and `E-v1.js`

### Analytics & Tracking
- **Google Tag Manager**: Container ID `GTM-5NVVFPL5`
- DataLayer events: `page_view`, `lead` (with ecommerce data)
- 250ms delay before checkout redirect to ensure tracking fires

### Database
- **PostgreSQL**: Connection via `DATABASE_URL` environment variable
- **Drizzle ORM**: Type-safe database queries
- **connect-pg-simple**: Session storage (available but not currently used)

### UI Framework
- **shadcn/ui**: Pre-built accessible components based on Radix UI primitives
- **Embla Carousel**: Product image carousel with autoplay capability
- **Lucide Icons**: Icon library

### Fonts
- **Inter**: Primary sans-serif font
- **Outfit**: Display/heading font
- Google Fonts loaded via CDN