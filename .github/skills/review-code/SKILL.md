---
name: review-code
description: "Review XPBRO frontend code for bugs, architecture violations, security problems, responsiveness, and maintainability."
disable-model-invocation: true
---
# XPBRO Code Review

Review the requested code or recent changes.

Do not modify code unless explicitly requested.

## Context

Read relevant project documentation:

- MASTER_CONTEXT.md
- FRONTEND_ARCHITECTURE.md
- CURRENT_IMPLEMENTATION.md

Inspect the actual implementation.

The codebase is the source of truth.

## Review Areas

### 1. Architecture

Check:

- Components are presentation-focused.
- Business logic belongs in custom hooks.
- API communication belongs in API modules.
- Server state uses TanStack Query.
- Authentication state uses AuthContext.
- Existing architecture is respected.

### 2. TypeScript

Check:

- Strict typing
- Avoidance of any
- Correct API types
- Correct component props
- Type safety
- Unnecessary type assertions

### 3. React

Check:

- Functional components
- Hook rules
- Unnecessary useEffect
- Unnecessary state
- Unnecessary re-renders
- Missing keys
- Component complexity

### 4. API

Check:

- Existing Axios singleton is used.
- API functions are correctly separated.
- Request and response types are correct.
- Error handling is appropriate.
- No invented endpoints.
- No duplicate Axios instances.

### 5. TanStack Query

Check:

- Correct useQuery usage.
- Correct useMutation usage.
- Query keys follow conventions.
- Mutations invalidate relevant queries.
- Server state is not duplicated unnecessarily.
- Cache behavior is appropriate.

### 6. Authentication and Security

Check:

- Access tokens remain in memory.
- Refresh tokens are not accessible to JavaScript.
- No tokens are stored in localStorage.
- No tokens are stored in sessionStorage.
- Protected routes are respected.
- Admin routes are protected.
- No authentication bypasses.
- No sensitive information is logged.
- No direct Supabase access.

### 7. Responsive Design

Check:

- Mobile-first implementation.
- Minimum 320px width.
- No horizontal page overflow.
- Responsive layouts.
- Tables use overflow-x-auto.
- Action groups use flex-wrap.
- Forms work on mobile.
- Desktop and tablet layouts remain usable.

### 8. Accessibility

Check:

- Labels
- Keyboard navigation
- Semantic HTML
- Accessible controls
- Readable text
- Appropriate interaction states

### 9. Maintainability

Check:

- Duplicate code
- Unnecessary complexity
- Naming
- File organization
- Reusability
- Unrelated changes
- Inconsistent project patterns

## Review Output

Prioritize findings.

### Critical

Security vulnerabilities or severe functional problems.

### High

Major bugs, architecture violations, or broken functionality.

### Medium

Maintainability, UX, performance, or correctness issues.

### Low

Minor improvements and style issues.

For each finding provide:

- Severity
- File
- Location when available
- Problem
- Why it matters
- Recommended fix

If no issues are found, explicitly say so.

Do not invent problems.

Do not report stylistic preferences as bugs.

## Final Summary

Include:

- Overall assessment
- Critical findings
- High findings
- Medium findings
- Low findings
- Recommendations

Do not modify files unless modification is explicitly requested.
