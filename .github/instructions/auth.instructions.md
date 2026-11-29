---
applyTo: "src/auth/**/*.{ts,tsx}"
---

# XPBRO Authentication Instructions

## Authentication Authority

Authentication and authorization are handled exclusively
by the ASP.NET Core backend.

The frontend must never communicate directly with Supabase Auth.

## Access Token

Access tokens must be stored only in memory.

Existing locations:

- AuthContext
- Axios runtime state

Never store access tokens in:

- localStorage
- sessionStorage
- JavaScript-accessible cookies
- Persistent browser storage

## Refresh Token

Refresh tokens are stored in HttpOnly cookies.

Cookie configuration documented by the project:

- HttpOnly
- Secure
- SameSite=None

JavaScript must never access the refresh token.

## AuthContext

AuthContext is the source of truth for authentication state.

Existing state:

- user
- isAuthenticated
- isLoading

Existing responsibilities:

- login
- logout
- authenticate
- refreshUser
- clearAuthentication

Do not create a second authentication context.

Do not duplicate authentication state in other contexts.

## Startup Authentication

The documented startup flow:

1. Application starts.
2. POST /auth/refresh.
3. Receive access token.
4. GET /account/me.
5. Establish authenticated session.

Respect the existing implementation.

## Automatic Token Refresh

Documented flow:

1. Protected API request.
2. 401 Unauthorized.
3. POST /auth/refresh.
4. Receive new access token.
5. Retry original request.

Do not implement duplicate refresh mechanisms.

Do not create infinite retry loops.

Respect the existing Axios interceptor implementation.

## Google OAuth

The documented flow:

1. Frontend initiates Google login.
2. Backend handles OAuth.
3. Backend callback redirects to frontend.
4. Frontend processes authentication.
5. AuthContext establishes authentication.
6. User is redirected to the appropriate page.

Inspect the existing callback implementation before making changes.

## Routes

Public routes include:

- /login
- /register
- /auth/callback

Protected routes must use existing protection mechanisms.

Admin routes must use AdminRoute.

## Authentication Changes

Before modifying authentication:

1. Inspect AuthContext.
2. Inspect Axios configuration.
3. Inspect auth.api.ts.
4. Inspect route protection.
5. Inspect current refresh behavior.
6. Identify security implications.

Never change token storage or authentication architecture
without explicit approval.

## Security

- Never expose refresh tokens.
- Never log tokens.
- Never persist JWTs.
- Never bypass authorization.
- Never assume frontend route protection is sufficient
  for backend authorization.
- Never weaken security to make a feature work.
