# XPBRO FRONTEND ROADMAP

This roadmap describes the documented planned development
direction of XPBRO frontend.

Actual progress must be verified against the codebase.

---

# Phase 1 — Core Application

## Authentication

- Login
- Registration
- Logout
- Google OAuth
- Refresh token bootstrap
- Automatic JWT refresh

## User Administration

- User listing
- Enable user
- Disable user
- Delete user
- Assign role
- Remove role
- Reset password

Status: Documented as implemented.

## BoardGameGeek Integration

Partial implementation:

- BGG username loading
- BGG username saving
- BGG connection verification
- Profile integration UI
- Collection/import count display

Not implemented:

- Collection synchronization API and workflow
- Initial connected-state persistence in the profile card
- Board Game Arena integration

Status: Partial.

## Steam Integration

Implemented:

- Steam OpenID account linking to an existing XPBRO account
- Steam profile and library connection checks
- Steam library synchronization and profile counts

The Steam library must be public for game synchronization.

---

# Phase 2 — Account and Session Security

## Password Recovery

- Forgot Password page
- Password reset page
- Password recovery flow

## Email Verification

- Verify email page
- Email verification flow

## Sessions

- Session management
- Active sessions
- Session revocation

## Active Devices

- Active devices page
- Device management

Status: Planned.

---

# Phase 3 — Administration and Platform

## Audit Logs

- Audit log page
- Administrative activity history
- Audit log visibility

## Notifications

- Notification center
- Notification UI
- Notification management

The News announcement pages, unread count, and mark-all-read UI are implemented
in the frontend. Their backend API dependencies are not verified in this
repository.

## UI System

- shadcn/ui migration
- Consistent component system

Status: Partial — backend endpoints and response contracts remain to be
implemented or verified.

---

# Phase 4 — UX and Expansion

## Dark Mode

- Theme support
- Dark mode

## Localization

- Localization support
- Multi-language UI

## Dashboard

- Advanced dashboard
- Additional statistics
- Improved dashboard experience

Status: Planned.

---

# Future Scaling Ideas

Potential future capabilities:

- Feature flags
- Notification center
- Sessions management
- Device management
- Audit logs
- Dark mode
- Localization

These are roadmap items, not assumptions about existing implementation.

---

# Development Principles

Each feature must:

- Respect frontend architecture.
- Use TypeScript strict mode.
- Be mobile-first.
- Be responsive.
- Use existing API infrastructure.
- Use TanStack Query for server state.
- Use custom hooks for business logic.
- Respect AuthContext.
- Keep access tokens in memory.
- Follow backend API contracts.
- Include appropriate loading and error states.
- Be validated before being marked complete.

---

# Updating the Roadmap

When a feature is completed:

1. Verify the implementation.
2. Update the phase status.
3. Update CURRENT_IMPLEMENTATION.md.
4. Update MASTER_CONTEXT.md if architectural context changes.
5. Update FRONTEND_ARCHITECTURE.md only if architecture changes.
6. Document any remaining work.

Do not mark features complete merely because files were created.
