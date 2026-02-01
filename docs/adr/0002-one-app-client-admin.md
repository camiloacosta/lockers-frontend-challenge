# One app for client and admin

**Status**: Accepted

## Context

We have admin flows (lockers, orders) and future client-facing flows. We could run them as separate apps (e.g. admin on a subdomain, client at root) or as one app with clear route boundaries.

## Decision

We use a single Next.js app. Admin lives under `/admin`, client at root. We share modules, infrastructure, and auth surface across both.

## Consequences

- Simpler deployment: one build, one host.
- Shared code (lockers, orders, shared UI) without cross-repo coupling.
- Route and layout organization must keep admin vs client clear; we use route groups (e.g. `(dashboard)`) and layouts to separate concerns.
