# XPBRO — GitHub Copilot Instructions

## Project

XPBRO is a React SPA frontend integrated with an ASP.NET Core backend.

The frontend must follow the existing architecture, security model,
coding standards, and responsive design requirements.

## Technology Stack

- React 19
- TypeScript (strict mode)
- Vite
- React Router
- Axios
- TanStack Query
- Tailwind CSS
- shadcn/ui (planned)

## Architecture

The frontend communicates exclusively with the ASP.NET Core API.

Never communicate directly with:

- PostgreSQL
- Supabase database
- Supabase Auth
- Supabase APIs

The backend is the single security authority.

Architecture:

UI Components
→ Custom Hooks
→ API Layer
→ ASP.NET Core Backend

Server state is managed using TanStack Query.

Authentication state is managed through AuthContext.

## Security Rules

- Access tokens must remain in memory only.
- Never store access tokens in localStorage.
- Never store access tokens in sessionStorage.
- Refresh tokens must be stored in HttpOnly cookies.
- JavaScript must never directly access refresh tokens.
- Never introduce a different authentication architecture without explicit approval.
- Never bypass existing authentication or authorization mechanisms.

## React Rules

- Use functional components.
- Use TypeScript.
- Use strict typing.
- Avoid unnecessary useEffect.
- Keep components presentation-focused.
- Move business logic into custom hooks.
- Reuse existing components, hooks, utilities, and API modules.
- Follow existing project patterns.

## API Rules

- Use the existing Axios instance.
- Keep API communication inside API modules.
- Do not call APIs directly from UI components.
- Use typed request and response models.
- Respect existing interceptors and token refresh logic.
- Do not create unnecessary Axios instances.

## React Query Rules

- useQuery for read operations.
- useMutation for write operations.
- Use existing query key conventions.
- Invalidate relevant queries after mutations.
- Avoid manual cache manipulation unless required.
- Do not duplicate server state in React Context.

## Responsive Design

Mobile-first is mandatory.

All UI must support:

- Minimum width: 320px
- Mobile
- Tablet
- Desktop

Requirements:

- No horizontal page overflow.
- Avoid fixed-width layouts.
- Use responsive Flexbox and Grid.
- Tables may scroll horizontally inside their own wrappers.
- Action groups must wrap.

## Styling

- Use Tailwind CSS.
- Follow existing styling patterns.
- Prefer utility-first styling.
- Do not introduce a new styling framework.
- shadcn/ui is planned but is not assumed to be installed.

## Code Quality

- Use async/await.
- No class components.
- Avoid unnecessary abstractions.
- Avoid duplicated logic.
- Avoid unrelated modifications.
- Do not create speculative files or functionality.
- Maintain existing naming conventions.

## Before Implementing

1. Inspect the existing code.
2. Read the relevant instructions.
3. Check the existing architecture.
4. Identify reusable components and hooks.
5. Identify impacted files.
6. Verify whether the functionality already exists.
7. Prepare a concise implementation plan for significant changes.

## During Implementation

- Follow the current architecture.
- Make the smallest appropriate change.
- Preserve existing functionality.
- Do not silently change architectural decisions.
- Do not invent backend endpoints.
- If backend functionality is missing, clearly identify it.

## After Implementation

- Review all changed files.
- Verify imports and types.
- Check responsive behavior.
- Check security implications.
- Check React Query invalidation.
- Report what was implemented.
- Report files created or modified.
- Report remaining work and limitations.

## Mandatory Project Context Review

Before implementing any feature, bug fix, refactoring,
or architectural change:

1. Read `docs/ai-context/MASTER_CONTEXT.md`.
2. Read `docs/ai-context/FRONTEND_ARCHITECTURE.md`.
3. Read `docs/ai-context/CURRENT_IMPLEMENTATION.md`.
4. Read `docs/ai-context/ROADMAP.md` when relevant.
5. Inspect the actual source code related to the task.
6. For work that integrates with the API, authentication, or server data,
   follow `docs/ai-context/FRONTEND_BACKEND_INTEGRATION.md`: read all listed
   backend contexts and inspect the relevant backend implementation before
   deciding whether frontend or backend changes are needed.

Do not rely only on the documentation.
The actual codebase is the source of truth.

For small changes, read the relevant sections only.

For large features, architectural changes, authentication
changes, or security-related changes, review all relevant
context documents before implementation.

If a documented decision conflicts with the actual code:

- Identify the discrepancy.
- Explain it.
- Do not silently change the architecture.
- Follow the existing implementation unless a change
  is explicitly requested.

Before implementing a feature, identify:

- Existing functionality
- Relevant architecture
- Existing API modules
- Existing hooks
- Existing components
- Existing routes
- Backend dependencies

Never create duplicate functionality without first
checking the existing codebase.

For API-integrated features, verify endpoint behavior, authorization, request
and response contracts, and error behavior against the backend source code.
If required backend behavior is missing or differs, clearly propose the
necessary backend changes; do not invent endpoints or silently assume a
contract. When a task includes backend changes, update the relevant backend
documentation and context files as well as affected frontend documentation.
Keep the backend API contract and frontend integration context synchronized.

## Important

The existing codebase is the source of truth for actual implementation.

Documentation describes intended architecture and known implementation.
If documentation and code disagree:

1. Identify the discrepancy.
2. Do not silently assume either is correct.
3. Explain the difference.
4. Follow the existing implementation unless a change is explicitly requested.
