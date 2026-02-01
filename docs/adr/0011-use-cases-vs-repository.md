# Use cases vs direct repository

**Status**: Accepted

## Context

Not every server action needs a use case. Some actions are simple CRUD (e.g. create locker: validate input, call repository, revalidate). Others involve multiple repositories or non-trivial business rules. We want a clear rule for when to introduce a use case.

## Decision

- **Use a use case** when: multiple repositories are involved, business rules go beyond simple CRUD, or the logic is reused from several entry points (e.g. mark order as delivered: load order, check status, update status, set access code).
- **Call the repository directly** from the server action when: a single repository call is enough and there is no extra business logic (e.g. create locker, list lockers).

Use cases live in `<module>/use-cases/`, are framework-agnostic, and receive `AppContext` (and other typed arguments) so they can be tested without Next.

## Consequences

- We have fewer use-case files; most actions stay thin and call one repository.
- The `deliver-order` use case in `src/modules/orders/use-cases/deliver-order.ts` is the reference example for when to use a use case.
