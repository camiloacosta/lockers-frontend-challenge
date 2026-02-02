# Single session cookie (no simultaneous client and admin)

**Status**: Accepted

## Context

We have one app with client and admin fronts ([ADR 0002](0002-one-app-client-admin.md)) and JWT sessions in HTTP-only cookies ([ADR 0005](0005-jwt-cookies-jose.md)). We had to choose whether to use one cookie name for both areas or two (e.g. `client_session` and `admin_session`).

## Decision

We use **one cookie** (same name) for the active session. We set the cookie **path to `/`** so the session is sent for all routes (client and admin). The user has at most one active session at a time: they cannot be logged in as a client and as an admin in the same browser simultaneously. The JWT payload carries a role (or equivalent) so the server can enforce access per route (e.g. `/admin` requires an admin session).

## Consequences

- **Simplicity**: One session mechanism, one cookie, one middleware; no branching by cookie name.
- **Single identity**: Logging in as admin overwrites a client session (and vice versa). Switching role requires signing out and signing in again. We accept this trade-off.
- **Enforcement**: Middleware and server code must always validate the token and check role/audience for the requested path; the cookie name does not replace that.
- We do **not** support being logged in as both client and admin at the same time in the same browser.
