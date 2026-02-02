# Lockers distance sort in application (not in DB)

**Status**: Accepted

## Context

We need to show lockers to the client ordered by distance from their location (lat, lng). The options are: sort in the database (e.g. raw SQL with a Haversine expression or PostGIS) or fetch lockers and sort in the application.

## Decision

We sort lockers by distance **in the application**: we fetch the full locker list (via the existing repository/list) and sort it using a Haversine (or equivalent) helper in Node.

## Consequences

- **Simplicity**: No raw SQL, no DB-specific geo functions; works with current Prisma schema and any supported DB.
- **Testability**: Distance logic lives in one place (e.g. `src/lib/geo.ts`); easy to unit test and reuse.
- **Scale**: Fine for MVP and for tens or hundreds of lockers; if the locker set grows large, we can introduce a DB-side sort (e.g. Prisma `$queryRaw` with Haversine) and document the change in a new ADR.
- **Implementation**: `getLockersNear(lat, lng)` (or equivalent) calls the existing list, then sorts by distance to `(lat, lng)` and returns the same list shape.
