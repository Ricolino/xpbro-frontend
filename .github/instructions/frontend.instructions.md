---
applyTo: "src/**/*.{ts,tsx}"
---

# XPBRO Frontend Development Instructions

## Framework

- React 19
- TypeScript strict mode
- Vite
- React Router
- TanStack Query
- Tailwind CSS

## Components

- Use functional components.
- Use typed props.
- Avoid class components.
- Keep components focused.
- Components should primarily handle rendering and user interaction.
- Business logic belongs in custom hooks.
- Reuse existing components.
- Avoid unnecessarily large components.

## Hooks

- Use custom hooks for reusable business logic.
- Follow existing hook naming conventions.
- Hooks must not duplicate business logic.
- Server state must be managed through TanStack Query.
- Authentication state must use the existing AuthContext.

## TypeScript

- Avoid any.
- Use explicit types when appropriate.
- Use existing shared types.
- Avoid duplicating interfaces.
- Keep API models properly typed.
- Respect strict mode.

## React

- Avoid unnecessary useEffect.
- Avoid unnecessary state.
- Avoid duplicating server state.
- Follow React lifecycle and hook rules.
- Use stable keys when rendering lists.
- Avoid unnecessary re-renders.

## Project Structure

Follow the existing structure:

- app/
- api/
- auth/
- hooks/
- components/
- pages/
- features/
- types/

Do not reorganize the project unless explicitly requested.

## Routing

Use React Router.

Respect existing:

- ProtectedRoute
- AdminRoute
- AppLayout
- Route definitions

Do not bypass route protection.

## Data

API requests must use the API layer.

Use TanStack Query for server state.

Do not store server data redundantly in component state
or global context.

## Error Handling

Follow existing API and mutation error handling patterns.

Provide appropriate loading, error, success, and empty states
when applicable.

## Naming

Follow existing conventions.

Prefer descriptive names.

Use PascalCase for components.

Use camelCase for functions, variables, and hooks.

Hooks should start with use.

## Before Changes

Inspect the existing implementation and reuse existing patterns.

Do not assume a component, hook, API endpoint, or type exists
without checking.
