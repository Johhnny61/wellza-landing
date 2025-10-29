# WELLZA - Швейная фабрика

## Overview

WELLZA is a professional landing page website for a textile manufacturing company based in Bishkek, Kyrgyzstan, specializing in second-layer clothing production (jackets, vests, windbreakers). The application is a single-page website built with React and TypeScript, featuring a modern responsive design with smooth animations, a WhatsApp floating button for quick customer communication, and a Telegram-integrated contact form. The site showcases company information, product catalog, manufacturing process steps, and contact details with an industrial-professional aesthetic targeting B2B customers.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System:**
- **React 18 + TypeScript** - Component-based UI with type safety
- **Vite** - Fast development server and optimized production builds
- **Wouter** - Lightweight client-side routing (currently single-page with 404 fallback)

**Styling & UI:**
- **Tailwind CSS** - Utility-first CSS framework with custom design tokens
- **Shadcn UI** - Pre-built accessible component library (New York style variant)
- **Custom Design System** - Professional industrial color palette (Navy Blue primary, Warm Orange accent) with mobile-first responsive approach
- **Google Fonts** - Montserrat (headings) and Open Sans (body text) loaded via CDN

**State Management:**
- **TanStack Query (React Query)** - Server state management, data fetching, and caching
- **React Hook Form** - Form state management with validation
  - Integrated with Zod via `@hookform/resolvers/zod`
  - Client-side validation before API submission
  - Russian error messages displayed inline via `<FormMessage />`
- **React Hooks** - Local component state management

**Design Pattern:**
- Component-based architecture with separation of concerns
- Reusable UI components in `/components/ui/`
- Feature components for each landing page section (Hero, About, Catalog, Process, Contact, Footer)
- Custom hooks for responsive behavior (`use-mobile`, `use-toast`)

### Backend Architecture

**Server Framework:**
- **Express.js** - RESTful API server with middleware support
- **Node.js (ESM)** - ES modules for modern JavaScript

**Development Setup:**
- **Vite Middleware Mode** - Seamless integration between frontend and backend in development
- **Static File Serving** - Production builds served from `dist/public`

**API Endpoints:**
- `POST /api/contact` - Handles contact form submissions and sends notifications to Telegram
  - Validates request body using shared Zod schema
  - Returns localized Russian error messages on validation failures
  - Sends formatted HTML messages to Telegram bot with customer details and timestamp

**Data Validation:**
- **Zod** - Schema validation for API requests with Russian error messages
- **Drizzle-Zod** - Database schema to Zod schema conversion
- **Shared Schema (`shared/schema.ts`)** - Used by both frontend (react-hook-form) and backend for consistent validation
  - `contactFormSchema` - Validates name (min 2 chars), phone (min 10 chars), message (min 10 chars)

### Data Storage Solutions

**Database:**
- **PostgreSQL** - Configured via Drizzle ORM but currently minimal usage (user schema exists but not actively used)
- **@neondatabase/serverless** - Neon serverless PostgreSQL driver
- **Drizzle ORM** - Type-safe SQL query builder and migrations

**Schema Definition:**
- Users table with UUID primary keys (foundation for future authentication)
- Contact form validation schema (name, phone, message)

**In-Memory Storage:**
- `MemStorage` class for temporary user data (currently not utilized in main application flow)

### External Dependencies

**Third-Party Services:**
- **Telegram Bot API** - Contact form submissions sent as formatted messages to configured chat
  - Requires `TELEGRAM_BOT_TOKEN` and `TELEGRAM_CHAT_ID` environment variables
  - HTML-formatted messages with customer details
- **WhatsApp Business** - Direct customer communication via floating button (hardcoded to +996702015911)

**Image Assets:**
- Static images stored in `/attached_assets/stock_images/`
- Product photos and fabric textures for catalog display
- Hero section background image

**Deployment:**
- **Vercel** - Primary deployment platform with custom configuration
- Build output: `dist/public` for frontend, `dist/index.js` for backend
- API routes proxied through Vercel rewrites

**Development Tools:**
- **ESBuild** - Backend bundling for production
- **TypeScript** - Type checking without emit
- **Drizzle Kit** - Database schema management and migrations

**Key Environment Variables:**
- `DATABASE_URL` - PostgreSQL connection string
- `TELEGRAM_BOT_TOKEN` - Telegram bot authentication
- `TELEGRAM_CHAT_ID` - Target chat for notifications
- `NODE_ENV` - Environment mode (development/production)