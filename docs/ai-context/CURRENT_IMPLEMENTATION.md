# XPBRO FRONTEND — CURRENT IMPLEMENTATION

Version: 4.0

This document describes the functionality documented
as implemented in XPBRO frontend.

Verify the actual source code before relying on this document.

---

# 1. Application

Implemented application files:

- query-client.ts
- providers.tsx
- router.tsx
- App.tsx
- main.tsx

---

# 2. API Modules

Implemented:

- axios.ts
- auth.api.ts
- account.api.ts
- users.api.ts
- BggApi.ts under src/features/integrations/api

---

# 3. Authentication

Implemented:

- AuthContext.tsx
- ProtectedRoute.tsx
- AdminRoute.tsx

Authentication features:

- Login
- Registration
- Logout
- Google OAuth
- Refresh token bootstrap
- Automatic JWT refresh

Security architecture:

Access Token
→ Memory only

Refresh Token
→ HttpOnly Cookie

---

# 4. Authentication Pages

Implemented:

- LoginPage
- RegisterPage
- GoogleCallbackPage

## Public Home

- Remains accessible to both unauthenticated and authenticated visitors.
- Shows a compact sign-in panel to unauthenticated visitors.
- Replaces the sign-in panel with a dashboard link for authenticated visitors.
- The header logo links to the public home page for all visitors.

## LoginPage

- Email login
- Password login
- Google login

## RegisterPage

- Registration
- Password confirmation

## GoogleCallbackPage

- Token handling
- Context authentication
- Redirect

---

# 5. Protected Pages

Implemented:

- DashboardPage
- ProfilePage

## DashboardPage

- Current user display
- Logout
- Full-width owned-games collection card with expandable sections and
  vertically scrollable game lists for each platform
- Displays XPBRO ranks for total, board-game, and digital-game collection size
- Collection UI reads `GET /games/collection`; the backend endpoint is not
  implemented in this frontend repository

### Owned Games Collection API Contract

The authenticated frontend expects:

- `GET /games/collection`
- Authentication: the existing bearer access token; the backend must determine
  the current user from the authenticated identity, not a client-supplied user
  ID
- `200 OK` response:

```json
{
  "platforms": [
    {
      "platformId": "steam",
      "platformName": "Steam",
      "platformType": "digital",
      "games": [
        {
          "id": "123456",
          "name": "Example Game"
        }
      ]
    }
  ],
  "rankings": {
    "total": {
      "rank": 18,
      "participantCount": 284
    },
    "board": {
      "rank": 4,
      "participantCount": 61
    },
    "digital": {
      "rank": 22,
      "participantCount": 239
    }
  }
}
```

Return an empty `platforms` array when no games are owned. Platforms with no
owned games may be omitted or returned with an empty `games` array. The
`platformId` must be stable and unique within the response; each game `id`
must be unique within its platform. `platformType` is either `board` or
`digital`. Return all owned games across connected platforms.

The three `rankings` entries are the authenticated user's competition rank
and the number of eligible XPBRO users in that ranking:

- `total`: all owned game entries across platforms
- `board`: owned entries on platforms classified as `board`
- `digital`: owned entries on platforms classified as `digital`

Count each game entry once per platform, matching the collection lists.
Only users with at least one game in the respective category participate.
Ties share a rank; the next rank is based on the number of users with a
strictly larger collection (for example, `1, 1, 3`). Return `rank: null` if
the current user has no games in that category, and return `participantCount`
as `0` when there are no eligible users. The backend must compute ranks and
return only aggregate participant counts, never other users' identities or
individual collections.

This endpoint and response contract are proposed for backend implementation
and are not currently available in the frontend's backend dependencies.

## ProfilePage

The profile page is implemented as a read-oriented account screen:

- Display current user profile details
- Display account and security placeholders
- Load and display the configured BoardGameGeek username
- Save and test the configured BoardGameGeek username
- Display BoardGameGeek connection verification and collection counts
- Link Steam through Steam OpenID without changing XPBRO sign-in methods
- Display the verified Steam profile and library details when available
- Test Steam library access and synchronize public Steam game libraries
- Optionally connect a Microsoft/Xbox account to verify and display its
  Gamertag; the backend resolves and stores its XUID
- Display a dedicated Epic Games integration card; Epic connectivity is
  unavailable because no ASP.NET Core API contract is implemented
- Display a BGStats export file picker; importing is unavailable until a
  backend import endpoint and contract are provided

Profile editing, password changes, profile pictures, active sessions,
and password-management controls are not implemented on this page.

The profile picture and security controls are disabled "Coming Soon"
elements.

---

# 6. Administration

Implemented:

- AdminUsersPage
- Administration sections for users and news

User administration features:

- User listing
- Client-side user search
- Enable user
- Disable user
- Delete user
- Assign role
- Remove role
- Reset password

News administration features:

- Full-width news administration section
- Client-side news search
- News table
- Administrative news publication form UI

The news publication form is currently disabled because this frontend
repository does not have an administrative create/publish news API contract.

---

# 7. Hooks

## Authentication

- useCurrentUser
- useLogin
- useLogout

## Users

- useUsers
- useEnableUser
- useDisableUser
- useDeleteUser
- useAssignRole
- useRemoveRole
- useResetUserPassword

Business logic belongs in hooks.

---

# 8. Components

## Common

### ConfirmDialog

Reusable confirmation modal.

Used for destructive actions.

## Layout

### AppLayout

Shared authenticated application shell.

Responsibilities:

- Navigation
- User information
- Logout
- Main content

### PublicLayout and Header

- PublicLayout wraps the public home, login, and registration pages.
- The header logo links to the public home page.
- The desktop account menu shows the user's first initial (falling back to the
  email initial, then `U`) when authenticated, and a user icon otherwise.
- The header menu provides login and registration links when unauthenticated,
  and account navigation and logout when authenticated.

## Users

### UserTable

Displays:

- Email
- Names
- Roles
- Active state

Actions:

- Enable
- Disable
- Roles
- Reset password
- Delete

### UserRolesModal

Responsibilities:

- Assign role
- Remove role

Supported roles documented:

- Admin
- Manager
- User

### ResetPasswordModal

Responsibilities:

- Set temporary password
- Validation
- Execute reset action

---

# 9. Admin User Flow

User Action
→ Custom Hook
→ API Layer
→ Backend
→ invalidateQueries(['users'])
→ UI Refresh

---

# 10. Profile Module

Implemented:

- Display current user
- Display account information
- BoardGameGeek username loading and saving
- BoardGameGeek connection testing

Not implemented on the profile page:

- Edit profile
- Change password
- Profile picture upload
- Active session management

---

# 11. Responsive Standards

Every page must:

- Work at 320px width
- Work on tablets
- Work on desktop

Forms:

- Mobile-first
- Progressive enhancement

Tables:

- Horizontal scrolling only inside table wrappers

# 11A. BoardGameGeek Integration

The profile page includes the BoardGameGeek integration card.

Implemented behavior:

- GET /bgg/profile loads the configured username.
- PUT /bgg/username saves a username.
- GET /bgg/connection-test verifies the configured account and is called when
  the profile page loads and after a username is saved.
- The card displays configured, connected, and verification states.
- The card displays BGG collection count and imported-game count.
- Collection sync is unavailable until a backend sync endpoint is implemented.

Not implemented:

- Backend BoardGameGeek collection synchronization
- Persistent BGG sync status and timestamp
- Board Game Arena integration
- Epic Games integration
- Xbox library synchronization

## 11C. BGStats Import

The profile page displays a BGStats import card with a file picker. The import
button remains disabled because this frontend repository does not include a
BGStats import API endpoint or request contract.

## 11D. News

The authenticated frontend includes:

- `/news` with paginated infinite scrolling and a manual load-more button
- Full article content displayed in each list card
- `/news/:slug` detail pages with the cover, category, publication date, and
  backend-provided HTML body
- An unread count in the header, capped at `News(99+)`
- A "mark all as read" action

The frontend uses these backend endpoints:

- `GET /api/news?cursor=<opaque-cursor>` returns `{ items, nextCursor }`.
  The initial request omits `cursor`; subsequent requests send the returned
  cursor. Each item has `slug`, `type` (`Announcement`, `Release`, or
  `Maintenance`), nullable `coverImageUrl` and `publishedAt`, `title`, and
  `excerpt`. `Announcement` is displayed with the `Important` badge.
- `GET /api/news/{slug}` returns one item with the same fields plus `bodyHtml`.
- `GET /api/news/unread-count` returns `{ count }` and requires authentication.
- `POST /api/news/mark-all-read` requires authentication and marks all
  announcements read for the current user.

The list and detail endpoints are anonymous; the unread endpoints are
authenticated. Axios uses `VITE_API_URL` as its base URL, so the News API
module uses `/news...` paths and relies on that base URL to provide the `/api`
prefix. The backend must sanitize `bodyHtml` before returning it because the
frontend renders that field as HTML.

---

# 11B. Steam Integration

The profile page includes a Steam integration card.

The authenticated frontend uses these backend endpoints:

- `GET /steam/profile` returns `steamId`, `configured`, `connected`,
  `gamesCount`, `importedGamesCount`, and nullable `lastSyncAt`.
- `POST /steam/connect` returns an `authorizationUrl` for Steam OpenID and
  sets a short-lived HttpOnly nonce cookie.
- `GET /steam/callback` validates the Steam OpenID response, associates the
  verified SteamID64 with the XPBRO user from protected state, and redirects
  to `/profile?steam=connected`, `cancelled`, `already-linked`, or `error`.
- `GET /steam/connection-test` returns `success`, `userExists`,
  `profileAccessible`, `apiReachable`, `gamesCount`, and
  `importedGamesCount`.
- `POST /steam/sync` returns `gamesCount`, `importedGamesCount`, and
  `lastSyncAt`.

The Steam callback authenticates only the Steam account association. XPBRO
authentication remains the existing password or Google flow. Steam OpenID
assertions are verified server-to-server; no Steam access or refresh tokens
are stored.

- Existing SteamID64 values entered manually are not treated as verified links;
  those users must connect Steam through OpenID.
- `connected` means Steam ownership was verified and linked.
- The Steam library must be publicly accessible for game counts and sync.
- `importedGamesCount` represents the total number of Steam library games
  currently present in XPBRO, not only the number newly imported in one sync.
- `GET /steam/profile` and `GET /steam/connection-test` may include
  `personaName`, `avatarUrl`, `profileUrl`, and `visibility` to display Steam
  account details after connection verification.

---

# 12. Planned Common Components

These components are implemented:

- Loading.tsx
- ErrorMessage.tsx
- EmptyState.tsx

---

# 13. Planned Layout Components

The actual layout components are:

- AppLayout.tsx
- Header.tsx
- Footer.tsx
- PublicLayout.tsx

There is no Sidebar.tsx.

---

# 14. Planned Authentication Pages

- ForgotPasswordPage
- ResetPasswordPage
- VerifyEmailPage

---

# 15. Planned Account Pages

- SessionsPage
- ActiveDevicesPage

---

# 16. Planned Administration Pages

- AuditLogsPage

---

# 17. Implementation Status

## Phase 1

Documented complete:

- Core authentication
- User administration

## Phase 2

Planned:

- Sessions
- Password recovery
- Email verification

## Phase 3

Planned:

- Audit logs
- Notifications
- shadcn/ui

## Phase 4

Planned:

- Dark mode
- Localization
- Advanced dashboard

---

# 18. Important Instructions for AI

Before creating any functionality:

1. Check whether it already exists.
2. Inspect actual source code.
3. Reuse existing hooks and API modules.
4. Reuse existing UI components.
5. Avoid duplicate implementations.
6. Verify the backend API contract.
7. Update this document when implementation status changes.

Documentation is not proof that code exists.

The actual codebase is the source of truth.
