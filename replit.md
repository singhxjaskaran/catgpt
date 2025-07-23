# CatGPT - Retro Cat Meme Search Engine

## Overview

CatGPT is a retro-themed cat meme search engine built with a modern tech stack but styled with a nostalgic CRT/terminal aesthetic. The application allows users to search, browse, favorite, and discover cat memes through various interfaces including search, random generation, categories, and favorites management.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Full-Stack Architecture
The application follows a monorepo structure with a clear separation between client, server, and shared components:

- **Frontend**: React SPA with TypeScript, using Vite for build tooling
- **Backend**: Express.js REST API server
- **Database**: PostgreSQL with Drizzle ORM (using Neon serverless)
- **Styling**: Tailwind CSS with custom retro/terminal theme
- **UI Components**: Radix UI with shadcn/ui component library
- **State Management**: TanStack Query for server state management
- **Routing**: Wouter for client-side routing

### Directory Structure
```
├── client/          # React frontend application
├── server/          # Express.js backend API
├── shared/          # Shared TypeScript types and schemas
├── migrations/      # Database migration files
└── dist/           # Build output directory
```

## Key Components

### Frontend Architecture
- **Component Library**: Built on Radix UI primitives with shadcn/ui components
- **Styling**: Custom retro/terminal theme using CSS variables and Tailwind
- **State Management**: TanStack Query handles all server state and caching
- **Routing**: File-based routing using Wouter library
- **Build Tool**: Vite with React plugin and TypeScript support

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **API Design**: RESTful endpoints for memes, favorites, categories, and search
- **Database Layer**: Drizzle ORM with PostgreSQL
- **Development**: Hot reload with Vite middleware integration
- **Error Handling**: Centralized error middleware with proper HTTP status codes

### Database Schema
The application uses four main tables:
- **users**: User authentication (username, password)
- **memes**: Core meme data (title, filename, imageUrl, category, rating, tags, viewCount)
- **favorites**: User-meme relationship table
- **categories**: Meme categories with counts

## Data Flow

1. **Client Requests**: React components make API calls through TanStack Query
2. **Server Processing**: Express routes handle requests and interact with database via Drizzle ORM
3. **Database Operations**: PostgreSQL stores and retrieves meme data, user preferences, and relationships
4. **Response Caching**: TanStack Query caches responses and manages background updates
5. **UI Updates**: React components re-render based on query state changes

### Search Flow
- User enters search query in terminal-styled search component
- Frontend makes API request to `/api/memes/search`
- Backend performs database search across meme titles, categories, and tags
- Results are cached and displayed in grid layout

### Favorites Flow
- Users can favorite/unfavorite memes through heart icon interactions
- Frontend optimistically updates UI and makes API requests
- Backend manages user-meme relationships in favorites table
- Changes are reflected across all components via query invalidation

## External Dependencies

### UI and Styling
- **Radix UI**: Accessible component primitives
- **shadcn/ui**: Pre-built component library
- **Tailwind CSS**: Utility-first CSS framework
- **Lucide React**: Icon library
- **Custom Fonts**: Google Fonts (Courier Prime, VT323)

### Database and ORM
- **Neon Database**: Serverless PostgreSQL hosting
- **Drizzle ORM**: Type-safe database toolkit
- **Drizzle Kit**: Database migration and introspection tools

### Development Tools
- **Vite**: Build tool and dev server
- **TypeScript**: Type safety across frontend and backend
- **React Hook Form**: Form state management
- **Zod**: Runtime type validation

## Deployment Strategy

### Build Process
1. **Frontend Build**: Vite compiles React app to static assets in `dist/public`
2. **Backend Build**: esbuild bundles Express server to `dist/index.js`
3. **Database**: Drizzle migrations ensure schema consistency

### Production Setup
- **Server**: Node.js serves both API endpoints and static frontend files
- **Database**: PostgreSQL connection via environment variable `DATABASE_URL`
- **Static Assets**: Frontend built files served from `dist/public`

### Development Environment
- **Hot Reload**: Vite middleware provides instant frontend updates
- **API Proxy**: Development server proxies API requests to Express backend
- **Database**: Direct connection to PostgreSQL for development

### Environment Configuration
- **NODE_ENV**: Controls development vs production behavior
- **DATABASE_URL**: PostgreSQL connection string
- **Vite Config**: Handles path aliases and build optimization

The application is designed to be easily deployable to platforms like Replit, Vercel, or traditional VPS environments with minimal configuration changes.