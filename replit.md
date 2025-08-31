# Overview

This is a full-stack web application built with React, Express, and PostgreSQL, showcasing a Manuka honey e-commerce product page. The application features a modern UI built with shadcn/ui components and Tailwind CSS, with a Node.js backend using Express and Drizzle ORM for database management. The project appears to be in early development with basic infrastructure in place for user management, product catalog, and filtering functionality.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The client-side application is built with **React 18** using TypeScript and follows a component-based architecture. The application uses **Vite** as the build tool and development server, providing fast hot module replacement and optimized builds.

**UI Framework**: The application leverages **shadcn/ui** components built on top of **Radix UI primitives** for accessible, customizable components. **Tailwind CSS** handles styling with a comprehensive design system including custom CSS variables for theming.

**State Management**: Uses **TanStack Query** (React Query) for server state management, caching, and data fetching. Local component state is managed with React's built-in state management.

**Routing**: Implements client-side routing with **Wouter**, a lightweight routing library for React applications.

**Form Handling**: Integrates **React Hook Form** with **Zod** for form validation and type-safe form handling.

## Backend Architecture
The server is built with **Express.js** using TypeScript and follows a modular architecture pattern. The application uses ES modules throughout the codebase.

**Database Layer**: Implements **Drizzle ORM** with PostgreSQL as the primary database, configured to use **Neon Database** as the serverless PostgreSQL provider. The ORM provides type-safe database queries and schema management.

**Storage Interface**: Features an abstraction layer through the `IStorage` interface, currently implemented with an in-memory storage class (`MemStorage`) for development purposes. This design allows for easy switching to database-backed storage without changing the business logic.

**Development Setup**: Integrates Vite middleware in development mode for seamless frontend-backend development experience with hot reloading.

## Data Architecture
**Database Schema**: Defines three main entities:
- **Users**: Basic user management with username/password authentication
- **Products**: Product catalog with support for honey-specific attributes (UMF, MGO ratings)
- **Checkbox Filters**: Hierarchical filtering system for product categorization

**Type Safety**: Uses Drizzle-Zod integration to generate TypeScript types and validation schemas from database schema definitions, ensuring consistency between database and application types.

## Component Architecture
The frontend follows a modular component structure with clear separation of concerns:
- **UI Components**: Reusable shadcn/ui components in `components/ui/`
- **Feature Components**: Application-specific components like `RepHeader`, `RepLeftSidebar`, etc.
- **Page Components**: Route-level components that compose feature components
- **Hooks**: Custom React hooks for shared logic and mobile detection

## Build and Deployment
**Development**: Uses TSX for running TypeScript directly in development with Node.js
**Production**: Builds both frontend (Vite) and backend (esbuild) into a single distribution package
**Database Management**: Includes Drizzle Kit for schema migrations and database management

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL database provider configured through `@neondatabase/serverless`
- **Drizzle ORM**: Type-safe database toolkit with PostgreSQL dialect support

## UI and Styling
- **Radix UI**: Comprehensive library of accessible React components
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Lucide React**: Icon library for consistent iconography
- **shadcn/ui**: Pre-built component library built on Radix UI

## Development Tools
- **Vite**: Frontend build tool and development server
- **TypeScript**: Type checking and enhanced developer experience
- **esbuild**: Fast JavaScript bundler for backend builds
- **PostCSS**: CSS processing with Tailwind CSS integration

## State Management and Data Fetching
- **TanStack Query**: Server state management and caching
- **React Hook Form**: Form state management and validation
- **Zod**: Runtime type validation and schema parsing

## Utilities and Helpers
- **clsx/tailwind-merge**: Conditional CSS class composition
- **date-fns**: Date manipulation utilities
- **class-variance-authority**: Component variant management
- **nanoid**: Unique ID generation

## Replit Integration
- **@replit/vite-plugin-runtime-error-modal**: Development error handling
- **@replit/vite-plugin-cartographer**: Development environment integration (conditional)