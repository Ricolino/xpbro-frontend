---
applyTo: "src/components/**/*.{ts,tsx},src/pages/**/*.{ts,tsx}"
---

# XPBRO UI and Responsive Design Instructions

## Design Philosophy

Mobile-first.

Responsive by default.

All pages and components must support:

- 320px minimum width
- Mobile
- Tablet
- Desktop

## Layout

Use Flexbox for:

- Navigation
- Headers
- Toolbars
- Forms
- Action groups

Use Grid for:

- Dashboards
- Statistics
- Multi-column forms
- Administration panels

## Widths

Avoid fixed-width layouts.

Prefer:

- w-full
- max-w-md
- max-w-lg
- max-w-3xl
- max-w-7xl

Use responsive breakpoints where appropriate.

## Tables

Tables must be wrapped in horizontally scrollable containers.

Example:

<div className="overflow-x-auto">
  <table>
    ...
  </table>
</div>

Horizontal scrolling must remain limited
to the table container.

The page itself must not overflow horizontally.

## Action Groups

Action groups must support wrapping.

Preferred pattern:

flex flex-wrap gap-2

## Forms

Forms must be:

- Mobile-first
- Responsive
- Accessible
- Properly labeled
- Keyboard accessible

Use progressive enhancement where appropriate.

## Accessibility

- Keyboard navigation must work.
- Controls must be reachable.
- Inputs must have labels.
- Text must be readable.
- Interactive elements must have appropriate semantics.
- Do not rely only on color to communicate information.

## Components

Reuse existing components.

Known existing components:

- ConfirmDialog
- AppLayout
- UserTable
- UserRolesModal
- ResetPasswordModal

Do not duplicate existing functionality.

## States

Where appropriate, pages and components must support:

- Loading
- Error
- Empty
- Success
- Normal state

## Styling

Use Tailwind CSS.

Follow the existing project styling conventions.

Do not introduce a new UI framework.

shadcn/ui is planned, not assumed to be implemented.

## Responsive Verification

Before completing UI work, verify:

- 320px
- Mobile
- Tablet
- Desktop
- No page-level horizontal overflow
- Tables scroll inside their own wrappers
- Actions wrap correctly
- Forms remain usable
