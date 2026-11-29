---
name: implement-feature
description: "Implement a new XPBRO frontend feature following existing architecture, security, and coding conventions."
disable-model-invocation: true
---
# XPBRO Feature Implementation

Implement the requested feature following the existing XPBRO frontend architecture.

## Step 1 — Understand the project

Before making changes:

1. Inspect the existing codebase.
2. Read relevant Copilot instructions.
3. Read MASTER_CONTEXT.md.
4. Read FRONTEND_ARCHITECTURE.md.
5. Read CURRENT_IMPLEMENTATION.md.
6. Read ROADMAP.md when relevant.
7. Inspect related components, hooks, API modules, types, routes, and layouts.

Do not assume the documentation perfectly reflects the code.

The existing code is the source of truth for actual implementation.

## Step 2 — Analyze the feature

Identify:

- Feature requirements
- Existing related functionality
- Required pages
- Required components
- Required hooks
- Required API modules
- Required types
- Required routes
- Backend dependencies
- Authentication requirements
- Authorization requirements
- Responsive requirements

Check whether the feature already exists partially.

Avoid duplicating functionality.

## Step 3 — Prepare an implementation plan

Before significant implementation, provide:

### Feature Summary

Describe the feature.

### Existing Code

Identify reusable existing functionality.

### Files to Modify

List existing files that require modification.

### Files to Create

List new files and their responsibilities.

### API Requirements

Identify existing API endpoints.

Clearly identify missing backend endpoints or contracts.

Never invent backend endpoints as if they already exist.

### Implementation Steps

Provide a concise sequence of implementation steps.

## Step 4 — Implement

Follow XPBRO architecture.

Expected flow:

Component
→ Custom Hook
→ API Module
→ Axios
→ ASP.NET Core API

Use:

- React 19
- TypeScript strict
- React Router
- TanStack Query
- Axios singleton
- Tailwind CSS
- Existing authentication architecture

Rules:

- Business logic belongs in custom hooks.
- UI components remain presentation-focused.
- API calls belong in API modules.
- Server state belongs in TanStack Query.
- Use useQuery for reads.
- Use useMutation for writes.
- Invalidate relevant query keys after mutations.
- Reuse existing components and hooks.
- Do not duplicate authentication state.
- Do not introduce unnecessary abstractions.
- Do not modify unrelated files.

## Step 5 — UI

The feature must be:

- Mobile-first
- Responsive
- Usable at 320px
- Accessible
- Consistent with existing UI

Use:

- Flexbox for toolbars, forms, navigation, and actions.
- Grid for dashboards and multi-column layouts.
- flex-wrap for action groups.
- overflow-x-auto for tables.

Include loading, error, empty, and success states
when appropriate.

## Step 6 — Security

Check:

- Authentication requirements
- Authorization requirements
- Protected routes
- Token handling
- API security assumptions
- Sensitive data exposure

Never store JWTs persistently.

Never access Supabase directly.

Never bypass backend authorization.

## Step 7 — Verification

After implementation:

- Inspect all changed files.
- Check TypeScript types.
- Check imports.
- Check route configuration.
- Check API contracts.
- Check React Query query keys and invalidation.
- Check loading and error states.
- Check responsive behavior.
- Check security implications.

Run available validation commands when possible.

Do not claim tests passed if they were not executed.

## Step 8 — Final Report

Provide:

### Implemented

Summarize the feature.

### Files Created

List new files.

### Files Modified

List modified files.

### API Dependencies

List backend endpoints used.

Identify missing backend functionality.

### Validation

List checks performed and their results.

### Remaining Work

List incomplete items, limitations, and follow-up tasks.

## User Request

Implement the feature requested in the current conversation.
