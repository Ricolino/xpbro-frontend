---
applyTo: "src/api/**/*.{ts,tsx}"
---

# XPBRO API Layer Instructions

## Responsibility

The API layer is responsible for communicating
with the ASP.NET Core backend.

UI components must not directly perform HTTP requests.

## Axios

Use the existing Axios singleton.

Existing responsibilities include:

- Central HTTP configuration
- Authorization header injection
- Access token management
- Automatic refresh handling
- Retry failed requests

Do not create additional Axios instances without a clear reason.

Do not bypass existing interceptors.

## API Modules

Follow the existing API module structure.

Known modules:

- axios.ts
- auth.api.ts
- account.api.ts
- users.api.ts
- features/integrations/api/BggApi.ts

Keep API functionality separated by domain.

## API Functions

- Use async/await.
- Use typed request parameters.
- Use typed response models.
- Keep functions focused.
- Avoid UI-specific logic.
- Avoid business logic unrelated to HTTP communication.

## Authentication API

Existing documented operations:

- register
- login
- refresh
- logout
- logoutAll
- googleLogin
- forgotPassword
- resetPassword
- verifyEmail

Inspect actual API definitions before using or extending them.

## Account API

Existing documented operations:

- me
- updateProfile
- changePassword

## Users API

Existing documented operations:

- getUsers
- getUser
- updateUser
- enableUser
- disableUser
- deleteUser
- assignRole
- removeRole
- resetPassword

## Backend Integration

The frontend communicates exclusively with ASP.NET Core.

Do not:

- Query PostgreSQL directly.
- Access Supabase directly.
- Implement frontend database access.
- Invent endpoints.
- Invent response formats.

If an endpoint is missing:

1. Identify the requirement.
2. Explain the missing backend functionality.
3. Define the expected contract if necessary.
4. Do not pretend the endpoint exists.

## Types

Use existing types when available.

Avoid duplicating API response interfaces.

Keep request and response models consistent
with the backend contracts.

## Changes

Before creating a new API module:

1. Inspect existing API modules.
2. Check if the functionality already exists.
3. Follow the established patterns.
4. Reuse Axios configuration.
