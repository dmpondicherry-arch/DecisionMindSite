# Decision Minds - DataOps Solutions

## Overview

This is a professional single-page website for Decision Minds, a DataOps solutions company. The application is built as a modern React-based frontend with an Express.js backend, designed to showcase the company's end-to-end data operations services. The site features a clean, business-focused design with sections for hero content, service offerings, company advantages, and contact information.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development practices
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent, professional UI components
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state management and data fetching
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules for modern JavaScript features
- **Development**: tsx for TypeScript execution in development
- **Production**: esbuild for fast bundling and deployment

### Data Storage Solutions
- **Database**: PostgreSQL configured through Drizzle ORM
- **ORM**: Drizzle with Zod validation for type-safe database operations
- **Connection**: Neon Database serverless PostgreSQL adapter
- **Schema Management**: Drizzle Kit for migrations and schema management
- **Session Storage**: PostgreSQL-based session storage with connect-pg-simple

### Authentication and Authorization
- **Session Management**: Express sessions with PostgreSQL backend storage
- **User Schema**: Basic user table with username/password fields
- **Storage Interface**: Abstracted storage layer supporting both in-memory and database implementations

### UI/UX Design System
- **Component Library**: shadcn/ui based on Radix UI primitives
- **Theme**: "new-york" style with neutral base colors and CSS variables
- **Typography**: Inter font family for modern, readable text
- **Icons**: Lucide React for consistent iconography
- **Responsive Design**: Mobile-first approach with Tailwind breakpoints

### Development Environment
- **Hot Reload**: Vite HMR with runtime error overlay
- **Path Aliases**: TypeScript path mapping for clean imports (@/, @shared/, @assets/)
- **Code Quality**: TypeScript strict mode with comprehensive type checking
- **Build Process**: Separate client and server build pipelines

## External Dependencies

### Database Services
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **Drizzle ORM**: Type-safe database operations with PostgreSQL dialect

### UI Component Libraries
- **Radix UI**: Headless UI primitives for accessibility and functionality
- **shadcn/ui**: Pre-built component system with customizable styling
- **Lucide React**: Modern icon library with consistent design

### Development Tools
- **Vite**: Build tool with React plugin and development server
- **PostCSS**: CSS processing with Tailwind and Autoprefixer
- **esbuild**: Fast JavaScript bundler for production builds

### Styling and Design
- **Tailwind CSS**: Utility-first CSS framework with custom configuration
- **Google Fonts**: Web fonts (Inter, Architects Daughter, DM Sans, Fira Code, Geist Mono)
- **CSS Variables**: Dynamic theming support with custom properties

### Form Handling and Validation
- **React Hook Form**: Form state management with validation
- **Zod**: Schema validation library integrated with Drizzle
- **Hookform Resolvers**: Integration between React Hook Form and validation libraries

### Utility Libraries
- **date-fns**: Date manipulation and formatting
- **clsx**: Conditional className utility
- **class-variance-authority**: Type-safe variant API for component styling
- **nanoid**: Unique ID generation for components and data