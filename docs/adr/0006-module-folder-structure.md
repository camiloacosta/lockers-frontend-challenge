# Module folder structure

**Status**: Accepted

## Context

We need clear boundaries per feature and consistent places for domain logic, server entry points, and UI. We want a structure that scales as we add modules and that aligns with domain-driven organization.

## Decision

We organize feature code in domain-driven modules under `src/modules/<module>/` with:

- `contracts/` – Repository interfaces
- `domain/` – Entities and value objects
- `server/actions/` – Server actions (mutations, form handlers)
- `server/queries/` – Read-only server functions used by pages
- `types/` – DTOs and types used for client data
- `ui/components/` – Module-specific components
- `ui/screens/` – Module-specific screens (lists, details, forms)
- `use-cases/` – Only when needed (multiple repos, non-trivial business rules, or reused logic)

Infrastructure (database, repository implementations) lives in `src/infra/`. Core utilities (session, action-response) live in `src/lib/`.

## Consequences

- Predictable layout: anyone can find contracts, domain, server, and UI for a given feature.
