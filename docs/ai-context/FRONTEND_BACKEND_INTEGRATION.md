# XPBRO Frontend-Backend Integration Context

## Purpose

Use this document when planning or implementing frontend features that depend
on the XPBRO ASP.NET Core API. The frontend and backend are separate
repositories; the backend is the source of truth for API behavior and
authorization.

## Required Context Review

Before changing a frontend feature that reads or writes server data, depends on
authentication, or otherwise integrates with the API:

1. Read the relevant frontend context in `docs/ai-context/`, including
   `MASTER_CONTEXT.md`, `FRONTEND_ARCHITECTURE.md`, and
   `CURRENT_IMPLEMENTATION.md`. Read `ROADMAP.md` when relevant.
2. Read the backend contexts:
   - `../xpbro-backend/.github/context/XPBRO_MASTER_CONTEXT.md`
   - `../xpbro-backend/.github/context/XPBRO_BACKEND_IMPLEMENTATION.md`
   - `../xpbro-backend/.github/context/XPBRO_API_CONTRACT.md`
   - `../xpbro-backend/.github/copilot-instructions.md`
3. Inspect the actual relevant backend implementation. Depending on the
   feature, this can include controllers, DTOs, services, repository
   interfaces and implementations, authentication/authorization setup, and
   configuration. Context documents do not replace source-code verification.
4. For database-related backend work, also read
   `../xpbro-backend/.github/instructions/database.instructions.md` and consult
   the authoritative
   `../xpbro-backend/XpBro.SupabaseRepo/Supabase-Initial-Setup.txt`.

The backend repository is expected beside the frontend repository in the
workspace. If it is unavailable, state that backend implementation and
contracts could not be verified; do not infer missing behavior from frontend
types or old documentation.

## Integration Checks

For each feature, establish and report as relevant:

- Whether the required API endpoint exists and its actual method and route.
- Authentication and authorization requirements.
- Request and response shapes, validation, and relevant error behavior.
- Whether frontend behavior and types match the backend implementation.
- Any backend work needed if the required behavior is absent or different.

## Xbox Account Linking

The profile card optionally links the user's Microsoft/Xbox account without
changing XPBRO authentication. The frontend calls authenticated
`POST /xbox/connect`, then navigates to the returned `authorizationUrl`.
after the backend verifies the Xbox Live profile, it redirects to
`/profile?xbox=connected`; the frontend reloads `GET /xbox/profile`, which
returns the verified Gamertag and configured/connected flags. The backend
stores the XUID and Gamertag; the frontend does not receive or store the XUID.
An Xbox account already linked to another XPBRO user redirects with
`xbox=already-linked`. Xbox library synchronization remains unavailable.

## Steam Account Linking

The authenticated profile page calls `POST /steam/connect` and redirects to
the returned Steam OpenID authorization URL. The backend validates the
provider's assertion and protected state/nonce, stores the verified SteamID64
in `xpbro.user_platforms.external_user_id`, and redirects to
`/profile?steam=connected`. Steam is linked to the existing XPBRO user and
does not replace password or Google sign-in.

The frontend then loads `GET /steam/profile`. `GET /steam/connection-test`
checks access to Steam profile/library data, and `POST /steam/sync` imports
the accessible library. Steam library visibility is controlled by the Steam
user's privacy settings. The Steam Web API key remains on the backend, and
Steam OAuth tokens are not collected or stored.

`Steam:OpenIdReturnUrl` must be configured to the exact backend callback URL
(`/api/steam/callback`) for each environment. The backend validates the
return URL against this setting; the callback is anonymous because it is
invoked by Steam, while the initiating connect endpoint requires the XPBRO
bearer token.

Do not invent API routes, payload fields, or backend capabilities. If a
required backend change is outside the requested scope, describe the needed
backend changes rather than silently introducing an assumed contract. If the
task explicitly covers end-to-end implementation, keep frontend and backend
changes coordinated.

The frontend must continue to communicate only with the ASP.NET Core API. It
must not access PostgreSQL, Supabase database, Supabase Auth, or Supabase APIs
directly. Preserve the existing authentication architecture and security
rules.

## Documentation Synchronization

- When a backend code, API, database, configuration, or architecture change is
  made, update the relevant backend documentation and contexts under
  `../xpbro-backend/.github/`, including the API contract and implementation
  context when their scope is affected.
- When a backend API contract changes, update this integration context and
  the relevant frontend API documentation, types, and implementation as
  needed.
- When a frontend feature changes documented behavior or architecture, update
  the relevant frontend context documents.
- Database changes must follow the backend database instructions: use the
  authoritative idempotent setup script and do not add migration files or use
  migration tooling.
- Keep project documentation in English and ensure it describes verified
  behavior rather than planned or assumed functionality.
