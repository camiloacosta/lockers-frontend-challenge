# Server Actions vs external API

**Status**: Accepted

## Context

We need server-side mutations and queries from the same app. Options include a separate REST or GraphQL API (called from the frontend) or using Next.js Server Actions and server-side code directly.

## Decision

We use Next Server Actions and server-side code (queries, use cases, repositories). We do not maintain a separate REST or GraphQL API for this app.

## Consequences

- Less boilerplate: no API routes, no fetch wrappers for internal use.
- Colocation: actions and queries live next to the modules that use them; FormData works naturally with forms.
- We do not have an API-first contract for external consumers (e.g. mobile or third parties); if we need that later, we can add a dedicated API and document it in a new ADR.
