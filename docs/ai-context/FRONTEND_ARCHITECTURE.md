# XPBRO FRONTEND ARCHITECTURE

Version: 4.0

---

# 1. Vision

XPBRO frontend is a modern React SPA designed around:

- Security
- Maintainability
- Scalability
- Responsive-first development

---

# 2. Technology Stack

- React 19
- TypeScript (strict mode)
- Vite
- React Router
- Axios
- TanStack Query
- Tailwind CSS
- Supabase JavaScript SDK dependency (no direct application integration)
- lucide-react
- react-hot-toast

---

# 3. Core Architectural Principles

1. Authentication is handled exclusively by ASP.NET Core.
2. Frontend never interacts directly with Supabase.
3. Access tokens are stored only in memory.
4. Refresh tokens are stored only in HttpOnly cookies.
5. Mobile-first responsive design.
6. TanStack Query manages server state.
7. Components remain presentation-focused.
8. Business logic belongs in custom hooks.

---

# 4. Authentication Architecture

## 4.1 Access Token

Access token storage:

- AuthContext
- Axios runtime state

Access tokens must never be stored in:

- localStorage
- sessionStorage
- Browser persistent storage
- JavaScript-accessible cookies

## 4.2 Refresh Token

Refresh token storage:

- HttpOnly Cookie
- Secure Cookie
- SameSite=None

JavaScript must not have access to the refresh token.

---

# 5. Authentication Flows

## 5.1 Startup Authentication

Application Start
→ POST /auth/refresh
→ Receive Access Token
→ GET /account/me
→ Authenticated Session

## 5.2 Automatic Refresh

API Request
→ 401 Unauthorized
→ POST /auth/refresh
→ New Access Token
→ Retry Original Request

## 5.3 Google Authentication

Frontend
→ /auth/google/login
→ Google OAuth
→ Backend Callback
→ Redirect /auth/callback?token=jwt
→ AuthContext.authenticate()
→ Dashboard

Verify the current implementation before changing
the OAuth flow.

---

# 6. Folder Structure

Documented structure:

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
├── api/BggApi.ts
└── components/BggIntegrationCard.tsx

---

# 7. API Architecture

## 7.1 axios.ts

Responsibilities:

- Axios singleton
- Authorization header injection
- Automatic refresh handling
- Retry failed requests
- Central HTTP configuration

## 7.2 auth.api.ts

Operations:

- register
- login
- refresh
- logout
- logoutAll
- googleLogin
- forgotPassword
- resetPassword
- verifyEmail

## 7.3 account.api.ts

Operations:

- me
- updateProfile
- changePassword

## 7.4 users.api.ts

Operations:

- getUsers
- getUser
- updateUser
- enableUser
- disableUser
- deleteUser
- assignRole
- removeRole
- resetPassword

---

# 8. Auth Layer

## 8.1 AuthContext

State:

- user
- isAuthenticated
- isLoading

Methods:

- login
- logout
- authenticate
- refreshUser
- clearAuthentication

AuthContext is the source of truth for authentication state.

## 8.2 Routes

ProtectedRoute protects authenticated routes.

AdminRoute protects administrative routes.

Frontend protection does not replace backend authorization.

---

# 9. React Query Architecture

## Query Keys

- ['me']
- ['users']
- ['user', id]
- ['roles', id]

## Rules

- useQuery for reads.
- useMutation for writes.
- invalidateQueries after mutations.
- Avoid manual cache manipulation initially.

Server state belongs in TanStack Query.

---

# 10. Layout Architecture

## AppLayout

Responsibilities:

- Navigation
- User information
- Logout
- Main content outlet

Authenticated pages use AppLayout.

---

# 11. Responsive Design Standards

## Philosophy

Mobile-first.

Responsive by default.

Minimum supported width: 320px.

## Mandatory Rules

- No fixed-width page layouts.
- No horizontal page scrolling.
- Tables may scroll inside their own wrappers.
- Action groups must wrap.
- Responsive layouts are mandatory.

## Flexbox

Use for:

- Headers
- Navigation
- Toolbars
- Actions
- Forms

Typical pattern:

flex flex-col md:flex-row gap-4

## Grid

Use for:

- Dashboards
- Statistics
- Multi-column forms
- Administration panels

Typical pattern:

grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4

## Widths

Avoid:

- Fixed widths
- Pixel-based page layouts

Prefer:

- w-full
- max-w-md
- max-w-lg
- max-w-3xl
- max-w-7xl

## Tables

Use:

overflow-x-auto

around tables.

## Action Groups

Use:

flex flex-wrap gap-2

---

# 12. Accessibility

Requirements:

- Keyboard navigation
- Reachable controls
- Readable text
- Mobile usability

---

# 13. Coding Standards

- Strict TypeScript
- Functional components
- Async/await
- Presentation components
- Custom hooks for business logic
- Tailwind utility-first styling

---

# 14. Future Scaling

Planned:

- Sessions management
- Device management
- Notification center
- Audit logs
- Feature flags
- Dark mode
- Localization

---

# 15. Architecture Change Policy

Do not silently change:

- Authentication architecture
- Token storage
- API communication architecture
- Server state management
- Routing protection
- Folder structure

If a change appears necessary:

1. Explain the reason.
2. Explain the impact.
3. Identify affected modules.
4. Propose the change.
5. Wait for approval if it changes a core architectural decision.
