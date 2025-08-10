# Overview

This is a Customer Relationship Management (CRM) web application built with a modern full-stack architecture. The application provides comprehensive customer management, lead tracking, activity monitoring, and reporting capabilities. It features a React-based frontend with shadcn/ui components and an Express.js backend with PostgreSQL database integration using Drizzle ORM.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React with TypeScript for type safety and component-based development
- **UI Library**: shadcn/ui components built on Radix UI primitives for accessible, customizable interface elements
- **Styling**: Tailwind CSS with CSS variables for consistent theming and responsive design
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state management and caching
- **Forms**: React Hook Form with Zod validation for type-safe form handling
- **Build Tool**: Vite for fast development and optimized production builds

## Backend Architecture
- **Framework**: Express.js with TypeScript for RESTful API development
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **Database Provider**: Neon Database (serverless PostgreSQL)
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Storage Pattern**: Repository pattern with in-memory fallback for development
- **API Design**: REST endpoints for CRUD operations on customers, leads, interactions, and user management

## Authentication & Authorization
- **Authentication**: Simple username/password authentication with local storage persistence
- **Session Management**: Client-side session storage (suitable for development/demo purposes)
- **User Roles**: Basic role-based access with admin and user roles defined in schema

## Data Models
- **Users**: Authentication and user profile management
- **Customers**: Core customer information with status tracking
- **Leads**: Sales opportunity tracking with value, priority, and status
- **Interactions**: Activity logging for customer and lead touchpoints
- **Relationships**: Foreign key relationships between customers, leads, and interactions

## Development & Deployment
- **Development**: Hot module replacement with Vite dev server
- **Production Build**: ESBuild for server bundling, Vite for client assets
- **Environment**: Replit-optimized with runtime error overlay and cartographer integration
- **Database Migrations**: Drizzle migrations with push-based schema updates

# External Dependencies

## Database & ORM
- **@neondatabase/serverless**: Serverless PostgreSQL database connection
- **drizzle-orm**: Type-safe ORM for database operations
- **drizzle-kit**: Schema management and migration tools

## UI Framework & Components
- **@radix-ui/***: Accessible UI primitives for complex components
- **@tanstack/react-query**: Server state management and data fetching
- **tailwindcss**: Utility-first CSS framework
- **class-variance-authority**: Variant-based component styling
- **lucide-react**: Icon library for consistent iconography

## Form Handling & Validation
- **react-hook-form**: Performant form library with minimal re-renders
- **@hookform/resolvers**: Validation resolver integration
- **zod**: Runtime type validation and schema definition
- **drizzle-zod**: Automatic Zod schema generation from Drizzle tables

## Development Tools
- **vite**: Fast build tool and development server
- **typescript**: Static type checking and enhanced developer experience
- **@replit/vite-plugin-runtime-error-modal**: Development error handling
- **@replit/vite-plugin-cartographer**: Replit integration for enhanced debugging

## Additional Libraries
- **wouter**: Lightweight routing for React applications
- **date-fns**: Date manipulation and formatting utilities
- **cmdk**: Command palette component for enhanced UX
- **embla-carousel-react**: Carousel/slider component functionality