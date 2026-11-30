# XPBRO FRONTEND — MASTER CONTEXT

Version: 2.0

## Purpose

This document provides the central context for the XPBRO frontend.

It describes the technology stack, architectural principles,
security model, development conventions, current application structure,
and future direction.

It is intended for developers and AI coding assistants.

---

# 1. Project Vision

XPBRO is a modern React SPA designed around:

- Security
- Maintainability
- Scalability
- Responsive-first development
- Clear separation of responsibilities
- Backend-controlled authentication and authorization

The frontend integrates with an ASP.NET Core backend.

The backend is the single security authority.

---

# 2. Technology Stack

- React 19
- TypeScript (strict mode)
- Vite
- React Router
- Axios
- TanStack Query
- Tailwind CSS
- Supabase JavaScript SDK dependency (no direct application integration is implemented)
- lucide-react
- react-hot-toast

---

# 3. Backend Integration

The frontend communicates exclusively with the ASP.NET Core API.

The frontend must never communicate directly with:

- PostgreSQL
- Supabase Auth
- Supabase APIs

All authentication, authorization, data access,
and business-critical security decisions belong to the backend.

For API-integrated frontend work, use
`FRONTEND_BACKEND_INTEGRATION.md` to review the backend contexts and verify the
relevant backend source. Keep frontend and backend API documentation in sync
when the contract changes.

---

# 4. Authentication Architecture

## Access Token

Access tokens are stored only in memory.

Known locations:

- AuthContext
- Axios runtime state

Never store access tokens in:

- localStorage
- sessionStorage
- JavaScript-accessible cookies
- Persistent browser storage

## Refresh Token

Refresh tokens are stored in HttpOnly cookies.

Documented cookie properties:

- HttpOnly
- Secure
- SameSite=None

JavaScript cannot access refresh tokens.

## Authentication State

AuthContext is the source of truth for authentication.

State:

- user
- isAuthenticated
- isLoading

Responsibilities:

- login
- logout
- authenticate
- refreshUser
- clearAuthentication

Do not introduce another authentication context.

---

# 5. Authentication Flows

## Application Startup

Application Start
→ POST /auth/refresh
→ Receive Access Token
→ GET /account/me
→ Authenticated Session

## Automatic Refresh

API Request
→ 401 Unauthorized
→ POST /auth/refresh
→ New Access Token
→ Retry Original Request

## Google Authentication

Frontend
→ Initiate Google Login
→ Backend Handles OAuth
→ Backend Callback
→ Redirect to Frontend Callback
→ AuthContext.authenticate()
→ Dashboard

Inspect actual implementation before changing these flows.

---

# 6. Frontend Architecture

Expected flow:

Page or Component
→ Custom Hook
→ API Module
→ Axios
→ ASP.NET Core Backend

## Responsibilities

### Components

- Rendering
- UI interactions
- Presentation
- Composition

### Custom Hooks

- Business logic
- Reusable application logic
- React Query integration
- Mutations and queries

### API Modules

- HTTP communication
- API request construction
- Typed API responses

### AuthContext

- Authentication state
- Authentication lifecycle

### TanStack Query

- Server state
- Query caching
- Loading state
- Mutation state
- Query invalidation

---

# 7. Folder Structure

Current documented structure:

src/
├── app/
├── api/
├── auth/
├── hooks/
├── components/
├── pages/
├── features/
├── types/
├── App.tsx
└── main.tsx

The integration feature currently has:

src/features/integrations/
├── api/
│   └── BggApi.ts
└── components/
    └── BggIntegrationCard.tsx

Follow the actual codebase if the structure has evolved.

---

# 8. API Layer

## axios.ts

Responsibilities:

- Axios singleton
- Central HTTP configuration
- Authorization header injection
- Access token management
- Automatic refresh handling
- Retry failed requests

## auth.api.ts

Documented operations:

- register
- login
- refresh
- logout
- logoutAll
- googleLogin
- forgotPassword
- resetPassword
- verifyEmail

## account.api.ts

Documented operations:

- me
- updateProfile
- changePassword

## users.api.ts

Documented operations:

- getUsers
- getUser
- updateUser
- enableUser
- disableUser
- deleteUser
- assignRole
- removeRole
- resetPassword

Verify actual endpoint implementations before use.

## BGG Integration API

The BoardGameGeek integration module provides:

- getProfile - GET /bgg/profile
- saveUsername - PUT /bgg/username
- testConnection - GET /bgg/connection-test

The synchronization callback is currently a placeholder. It does not call a
backend collection-sync endpoint yet.

## Steam Integration API

The Steam integration module provides:

- getProfile - GET /steam/profile
- beginConnect - POST /steam/connect
- testConnection - GET /steam/connection-test
- syncLibrary - POST /steam/sync

Account linking uses Steam OpenID through the backend. The Steam Web API key
remains server-side; the frontend never submits a SteamID64 for verification.

---

# 9. Auth Layer

## AuthContext

State:

- user
- isAuthenticated
- isLoading

Functions:

- login
- logout
- authenticate
- refreshUser
- clearAuthentication

## Route Protection

ProtectedRoute protects authenticated routes.

AdminRoute protects administrative routes.

Frontend route protection is not a replacement
for backend authorization.

---

# 10. React Query

## Query Keys

Documented query keys:

- ['me']
- ['users']
- ['user', id]
- ['roles', id]

## Rules

- useQuery for reads.
- useMutation for writes.
- invalidateQueries after mutations.
- Avoid unnecessary manual cache manipulation.
- Do not duplicate server state in global context.

---

# 11. Layout

## AppLayout

Responsibilities:

- Navigation
- Current user information
- Logout
- Main content outlet

Authenticated pages should use the existing AppLayout
where appropriate.

---

# 12. Responsive Design

Mobile-first.

Minimum supported width: 320px.

Requirements:

- Responsive by default.
- No fixed-width page layouts.
- No horizontal page scrolling.
- Tables may scroll horizontally inside their own wrappers.
- Action groups must wrap.

## Flexbox

Use for:

- Headers
- Navigation
- Toolbars
- Forms
- Action groups

## Grid

Use for:

- Dashboards
- Statistics
- Multi-column forms
- Administration panels

## Tables

Use overflow-x-auto wrappers.

## Action Groups

Use flex flex-wrap gap-2.

---

# 13. Coding Standards

- TypeScript strict mode
- Functional components
- Async/await
- No class components
- Presentation-focused components
- Custom hooks for business logic
- Tailwind utility-first styling
- Reuse existing patterns
- Avoid duplicated logic
- Avoid unnecessary abstractions

---

# 14. Current Application Modules

## Authentication

- Login
- Registration
- Google OAuth
- Logout
- Refresh token bootstrap
- Automatic JWT refresh

## Account

- Display profile
- Display account information
- Display security placeholders

## Administration

- User listing
- Enable user
- Disable user
- Delete user
- Assign role
- Remove role
- Reset password

## BoardGameGeek

- Load and display the configured BGG username
- Save a BGG username
- Test BGG user and collection access
- Display collection and imported-game counts
- Show verification and last-sync UI

Collection synchronization is not implemented. The profile page's sync
callback only logs a message and contains a commented TODO for a future API.

## Steam

- Link the current XPBRO account to a verified Steam account using OpenID
- Load Steam profile and library status
- Synchronize publicly accessible owned games through the backend

## Placeholder UI

The dashboard displays an owned-games collection UI grouped into expandable
platform sections, with total, board-game, and digital-game XPBRO ranks. Its
`GET /games/collection` data endpoint is not yet implemented. Other dashboard
and profile previews for activity, sessions, friends, achievements, and related
features remain informational placeholders.

---

# 15. Known Existing Components

- ConfirmDialog
- AppLayout
- UserTable
- UserRolesModal
- ResetPasswordModal

---

# 16. Future Direction

Planned functionality includes:

- Sessions management
- Active devices
- Password recovery
- Email verification
- Audit logs
- Notifications
- shadcn/ui
- Dark mode
- Localization
- Advanced dashboard

---

# 17. Development Rules

Every newly generated frontend file must:

- Use TypeScript.
- Follow mobile-first principles.
- Be responsive.
- Respect React Query conventions.
- Respect AuthContext architecture.
- Keep access tokens in memory.
- Use Tailwind CSS.
- Follow the existing project structure.
- Reuse existing functionality.

---

# 18. AI Assistant Rules

Before implementation:

1. Inspect the codebase.
2. Read relevant context.
3. Identify existing functionality.
4. Check API dependencies.
5. Prepare a plan for significant work.

During implementation:

- Follow the existing architecture.
- Do not invent endpoints.
- Do not invent missing functionality.
- Do not modify unrelated code.
- Do not silently change security decisions.

After implementation:

- Review changes.
- Verify types.
- Check responsiveness.
- Check security.
- Report modified files.
- Report remaining work.

The actual codebase is the source of truth.
