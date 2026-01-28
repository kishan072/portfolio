# Portfolio Website

## Overview

A multi-page personal portfolio website for Kishan S Shetty, built with a Gen-Z rave-themed aesthetic featuring neon colors, 3D visuals, and engaging animations. The site includes pages for Home, About, Experience, Skills, Education, and Contact, with a backend API for storing contact form submissions.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript, using Vite as the build tool
- **Routing**: Wouter for client-side routing with AnimatePresence for page transitions
- **Styling**: Tailwind CSS with custom rave-themed color palette (hot pink, cyan, neon green on dark background)
- **UI Components**: Shadcn/ui component library with Radix UI primitives
- **3D Graphics**: Three.js with React Three Fiber and Drei for immersive backgrounds and interactive skills visualization
- **Animations**: Framer Motion for page transitions and component animations
- **State Management**: TanStack React Query for server state and API calls
- **Forms**: React Hook Form with Zod validation

### Backend Architecture
- **Server**: Express.js running on Node.js with TypeScript
- **API Design**: RESTful endpoints defined in `shared/routes.ts` with Zod schemas for type-safe request/response validation
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Build Process**: Custom build script using esbuild for server and Vite for client

### Project Structure
- `client/` - React frontend application
  - `src/pages/` - Page components (Home, About, Experience, Skills, Education, Contact)
  - `src/components/` - Reusable components including RaveBackground, Navigation, CustomCursor
  - `src/components/ui/` - Shadcn UI components
- `server/` - Express backend
  - `routes.ts` - API endpoint definitions
  - `storage.ts` - Database access layer
  - `db.ts` - Database connection setup
- `shared/` - Shared code between frontend and backend
  - `schema.ts` - Drizzle database schema and Zod validation schemas
  - `routes.ts` - API route definitions with type-safe contracts

### Database Schema
Single `messages` table for contact form submissions:
- `id` - Serial primary key
- `name` - Text, required
- `email` - Text, required  
- `message` - Text, required
- `createdAt` - Timestamp with default

## External Dependencies

### Database
- PostgreSQL via `DATABASE_URL` environment variable
- Drizzle ORM for database operations
- `drizzle-kit` for schema migrations (run with `npm run db:push`)

### Key Frontend Libraries
- `@react-three/fiber` and `@react-three/drei` - 3D rendering
- `framer-motion` - Animations
- `@tanstack/react-query` - Data fetching
- `wouter` - Client-side routing
- `react-hook-form` with `@hookform/resolvers` - Form handling
- Full Radix UI component suite via Shadcn

### Development Tools
- Vite with React plugin for development server and builds
- Replit-specific plugins for development experience
- TypeScript for type safety across the stack