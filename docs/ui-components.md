# UI Components - Agent Instructions

## Overview
All UI elements in the Link Shortener application must use shadcn/ui components. Do not create custom components unless absolutely necessary and approved.

## Guidelines
- **Always use shadcn/ui**: Import and use existing shadcn/ui components from `@/components/ui/*`
- **No custom components**: Avoid building new UI components from scratch
- **Consistent styling**: Rely on shadcn/ui's built-in theming and Tailwind CSS classes
- **Accessibility**: shadcn/ui components are built with accessibility in mind - maintain this standard

## Usage
- Import components: `import { Button } from "@/components/ui/button"`
- Customize via props and Tailwind classes
- Check [shadcn/ui documentation](https://ui.shadcn.com/) for available components and props

## Installation
When adding new shadcn/ui components:
```bash
npx shadcn-ui@latest add [component-name]
```

## Exceptions
Custom components are only allowed for highly specific business logic that cannot be achieved with shadcn/ui. Approval required from lead developer.