# JWT in cookies and jose

**Status**: Accepted

## Context

We need a stateless session for admin (and future client) that is secure and not exposed to client JavaScript. We also need a JWT library that works in both Node and Edge runtimes.

## Decision

We store the session in a JWT inside an HTTP-only cookie. We sign and verify the JWT with **jose** (not the `jsonwebtoken` package).

## Consequences

- **Cookie**: HTTP-only and SameSite/Lax; the token is not readable by scripts, reducing XSS exposure. We set `secure` in production.
- **jose**: Same API surface in Edge and Node; no Node-only built-ins, so it works in Next.js Edge and serverless. Smaller bundle and no dependency on Node’s crypto in a way that breaks in Edge. We use `jwtVerify` and `SignJWT` in `src/lib/session.ts`.
