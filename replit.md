# Fleet & Car Tracker

## Overview

Fleet & Car Tracker is a multi-user web application for managing vehicle fleets, trip logging, and maintenance tracking. It supports two user roles — **drivers** (who log their own trips and maintenance) and **managers** (who view all drivers, vehicles, and aggregated data). The app features multi-language support (English, Arabic, German, French) with RTL layout for Arabic, data visualization charts, and a premium corporate dashboard UI.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend
- **Framework**: React with TypeScript, bundled by Vite
- **Routing**: Wouter (lightweight client-side router)
- **State Management**: Zustand for auth state (persisted to localStorage), TanStack React Query for server state
- **UI Components**: shadcn/ui component library (new-york style) built on Radix UI primitives, styled with Tailwind CSS and CSS variables for theming
- **Charts**: Recharts for fuel consumption and distance visualizations
- **Animations**: Framer Motion for page transitions and UI animations
- **Forms**: React Hook Form with Zod validation via @hookform/resolvers
- **Internationalization**: i18next + react-i18next with inline translation resources supporting EN, DE, FR, AR (RTL)
- **Path aliases**: `@/` maps to `client/src/`, `@shared/` maps to `shared/`

### Backend
- **Framework**: Express 5 running on Node.js with TypeScript (executed via tsx)
- **API Design**: RESTful JSON API under `/api/*` prefix. Route definitions are shared between client and server via `shared/routes.ts`, which includes Zod schemas for input validation and response typing
- **Authentication**: Mock/prototype auth — client sends username, server looks up user and returns user object. Auth state stored client-side in Zustand with localStorage persistence. No sessions or tokens currently.
- **Development**: Vite dev server runs as middleware on the Express HTTP server with HMR
- **Production**: Client is built with Vite to `dist/public/`, server is bundled with esbuild to `dist/index.cjs`

### Shared Layer (`shared/`)
- **Schema** (`shared/schema.ts`): Drizzle ORM table definitions for PostgreSQL — `users`, `vehicles`, `trips`, `maintenance`. Insert schemas generated via `drizzle-zod`. This is the single source of truth for types used by both client and server.
- **Routes** (`shared/routes.ts`): API contract definitions with paths, HTTP methods, Zod input/output schemas. Both client hooks and server route handlers reference this.

### Database
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Driver**: `pg` (node-postgres) Pool
- **Connection**: Via `DATABASE_URL` environment variable (required)
- **Migrations**: Drizzle Kit with `db:push` command for schema synchronization
- **Storage pattern**: `IStorage` interface in `server/storage.ts` with `DatabaseStorage` implementation, making it easy to swap storage backends

### Key Database Tables
- **users**: id, username, email, role (driver/manager), fullName
- **vehicles**: id, userId (owner), make, model, year, plateNumber, fuelType (petrol/diesel/electric), carType
- **trips**: id, vehicleId, userId, date, distance (km), fuelAmount (liters), notes
- **maintenance**: id, vehicleId, userId, type (oil_change/tires/brakes/part_replacement/cleaning/checkup/other), cost, date, notes

### API Endpoints
- `GET /api/users` — list all users
- `GET /api/users/:id` — get user by ID
- `POST /api/users` — create user
- `POST /api/users/login` — mock login by username
- `GET /api/vehicles` — list vehicles (filterable by userId)
- `POST /api/vehicles` — create vehicle
- `GET /api/trips` — list trips (filterable by userId)
- `POST /api/trips` — create trip
- `GET /api/maintenance` — list maintenance (filterable by userId)
- `POST /api/maintenance` — create maintenance record

### Page Structure
- `/login` — simple username-based login
- `/dashboard` — stats cards + charts (driver sees own data, manager sees all)
- `/vehicles` — vehicle list + add vehicle modal
- `/trips` — trip log list + add trip modal
- `/maintenance` — maintenance log list + add maintenance modal

## External Dependencies

- **PostgreSQL**: Required database, connected via `DATABASE_URL` environment variable
- **Google Fonts**: Inter and Outfit fonts loaded via CDN in index.html
- **No external auth service**: Auth is mocked client-side
- **No external APIs**: All data is self-contained in the PostgreSQL database
- **Replit Plugins**: `@replit/vite-plugin-runtime-error-modal`, `@replit/vite-plugin-cartographer`, `@replit/vite-plugin-dev-banner` used in development