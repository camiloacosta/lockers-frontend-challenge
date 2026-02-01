# Why shadcn

**Status**: Accepted

## Context

We need accessible, customizable UI components that fit our stack (React, TypeScript, Tailwind). We could use a traditional component library (npm package) or a copy-paste approach where we own the source.

## Decision

We use shadcn/ui: copy-paste components built on Radix UI primitives and Tailwind. We add components to the repo and own the code.

## Consequences

- We own the code: full control over styles and behavior; no version lock-in from a prebuilt package.
- We can tailor components to our design and accessibility needs.
- We maintain the copied components when we upgrade Radix or Tailwind; the trade-off is acceptable for the flexibility we gain.
