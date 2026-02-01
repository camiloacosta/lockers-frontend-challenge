# ui/components vs ui/screens

**Status**: Accepted

## Context

We need to separate small, reusable UI building blocks from full-page or section-level compositions. Without a convention, “components” can mean both a button and an entire list screen.

## Decision

- **components** – Small, reusable UI: forms, buttons, inputs, tables, dialogs. They accept props and are as generic as possible. Used by screens and other components.
- **screens** – Full compositions that map to a route or a major section: list table, detail screen, login form screen, etc. They use components and often encapsulate data loading and layout.

We use the same split in `shared/ui` (shared components and screens) and in each module’s `ui/` (module-specific components and screens).

## Consequences

- Screens map to routes/features; components stay generic and reusable.
- Example: `locker-form` is a component; `admin-locker-details-screen` and `admin-new-locker-screen` are screens that use it (see `src/modules/lockers/ui/`).
