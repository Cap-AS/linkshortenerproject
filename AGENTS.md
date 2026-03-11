# Link Shortener Project - Agent Instructions

This document outlines the coding standards, project structure, and guidelines for developing the Link Shortener application. All AI agents and developers must adhere to these standards to ensure consistency, maintainability, and scalability.

## Project Overview

The Link Shortener is a web application built with Next.js 16, TypeScript, and Drizzle ORM. It allows users to create shortened URLs with optional custom aliases, track click analytics, and manage their links through a user-friendly interface.

### Tech Stack
- **Frontend**: Next.js 16, React 19, TypeScript, Tailwind CSS, shadcn/ui
- **Backend**: Next.js API routes
- **Database**: Neon PostgreSQL with Drizzle ORM
- **Authentication**: Clerk
- **Styling**: Tailwind CSS with custom design system
- **Icons**: Lucide React

## Coding Standards

### General Guidelines
- Use TypeScript for all code
- Follow ESLint configuration
- Use meaningful variable and function names
- Write self-documenting code with clear comments where necessary
- Prefer functional programming patterns over class-based
- Use async/await for asynchronous operations

### File Structure
```
/
├── app/                 # Next.js app directory
│   ├── api/            # API routes
│   ├── (auth)/         # Auth-related pages
│   └── ...             # Other pages
├── components/         # Reusable UI components
├── db/                 # Database schema and connection
├── lib/                # Utility functions
├── docs/               # Agent-specific instructions
└── public/             # Static assets
```

### Naming Conventions
- **Files**: kebab-case (e.g., `url-shortener.ts`)
- **Components**: PascalCase (e.g., `UrlShortenerForm.tsx`)
- **Functions/Variables**: camelCase (e.g., `generateShortUrl`)
- **Types/Interfaces**: PascalCase (e.g., `UrlData`)
- **Database Tables**: snake_case (e.g., `shortened_urls`)

### Database Schema
- Use Drizzle ORM for all database operations
- Define schemas in `db/schema.ts`
- Use migrations for schema changes
- Follow relational database best practices

### API Design
- Use RESTful conventions
- Implement proper error handling
- Validate inputs using Zod or similar
- Return consistent JSON responses

### UI/UX Guidelines
- Use shadcn/ui components for consistency
- Implement responsive design
- Follow accessibility best practices
- Use Tailwind CSS utility classes
- Maintain dark mode support

### Testing
- Write unit tests for utility functions
- Integration tests for API routes
- E2E tests for critical user flows
- Aim for high test coverage

### Security
- Validate all user inputs
- Use Clerk for authentication
- Implement rate limiting for URL creation
- Sanitize URLs to prevent malicious redirects

## Agent-Specific Instructions

Detailed instructions for specific development tasks are available in the `/docs` directory:

**IT IS CRITICAL THAT YOU ALWAYS READ THE RELEVANT INDIVIDUAL INSTRUCTION FILES WITHIN THE `/docs` DIRECTORY BEFORE GENERATING ANY CODE.**

- `authentication.md` – rules for using Clerk, protecting `/dashboard`, and redirect logic for authenticated users.
- `ui-components.md` – guidelines for using shadcn/ui components and avoiding custom UI elements.

When working on a specific aspect of the project, refer to the corresponding agent instructions for detailed guidelines.

## Development Workflow

1. **Planning**: Understand requirements and choose appropriate agent
2. **Implementation**: Follow coding standards and agent-specific guidelines
3. **Testing**: Run tests and validate functionality
4. **Review**: Ensure code adheres to standards
5. **Deployment**: Use provided build scripts

## Tools and Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run lint` - Run ESLint
- `npm run db:generate` - Generate Drizzle migrations
- `npm run db:push` - Push schema changes to database

Always run `npm run lint` before committing code.</content>
<parameter name="filePath">c:\Users\asagal\Projects\WebProjects\linkshortenerproject\AGENTS.md
