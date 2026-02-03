# Client-side polling via GET API route

**Status**: Accepted

## Context

We need to poll for order status on the client while an order is pending. Server actions are POST-only; for repeated read-only fetching we prefer the correct HTTP verb. ADR 0009 uses Server Actions and RSC queries; we make a narrow exception for client-side polling.

## Decision

- For **client-side polling** (refetch on a timer from a client component), we use a **GET Route Handler** and `fetch`. We do not poll by calling a server action or `router.refresh()` in a loop.
- RSC pages and mutations are unchanged (ADR 0009).

## Consequences

- GET for reads; one (or a few) GET Route Handlers only where polling is needed; rest of the app stays Server Actions + RSC queries. Route Handler handles auth and JSON; client handles `fetch` and parsing.
