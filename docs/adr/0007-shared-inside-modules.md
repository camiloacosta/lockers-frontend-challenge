# Move shared to modules/shared

**Status**: Accepted

## Context

Shared UI components, types, and value objects (e.g. Coordinates) belong to the same “modules” world as feature modules but are not a single feature. We had to choose whether to keep them at `src/shared` or move them under `src/modules/`.

## Decision

We place shared code under `src/modules/shared/`. All feature-like code (including shared) lives under `modules/`; `shared` is a peer of `lockers`, `orders`, and `auth`.

## Consequences

- Single conceptual place for shared code: it is a module like the others, just without a single business feature.
- Imports use `@/modules/shared/...` for shared UI, types, and value objects.
