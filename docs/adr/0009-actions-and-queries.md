# Actions and queries

**Status**: Accepted

## Context

We need clear server entry points for mutations (e.g. create locker, complete order) vs read-only data (e.g. list lockers, get order list). We could use Route Handlers for both or split mutations and reads into different concepts.

## Decision

- **Actions** live in `<module>/server/actions/`. They are Server Actions (`"use server"`), handle mutations and form submissions, and take FormData or typed arguments.
- **Queries** live in `<module>/server/queries/`. They are async functions used by RSC/pages for read-only data; they are not exposed as Server Actions called from the client.
- We do not use Route Handlers for app-to-server communication; we use Server Actions for mutations and direct async calls from Server Components for queries.

## Consequences

- Colocation: actions and queries sit next to the module they serve. Actions return typed results (e.g. ActionResponse); queries return DTOs suitable for the client/page.
