# Repositories and App Context

**Status**: Accepted

## Context

We need an abstraction over persistence and a single way to pass it into use cases and server actions. We want to keep repository interfaces in the domain/module layer and implementations in infrastructure.

## Decision

- Repository **interfaces** live in `<module>/contracts/` (e.g. `LockerRepository`, `OrderRepository`).
- Repository **implementations** live in `src/infra/repositories/` (e.g. Prisma-based).
- **AppContext** is an interface that aggregates all repositories; it is defined in `src/modules/shared/types/app-context.ts`.
- **getAppContext()** in `src/infra/get-app-context.ts` returns the concrete context (same instance each time; we do not use request-scoped dependency injection).

## Consequences

- Use cases and actions receive a single `AppContext` and call `ctx.lockerRepository`, `ctx.orderRepository`, etc. Persistence is testable and swappable by providing a different context.
- Single wiring point: get-app-context and app-context define how the app gets its dependencies.
