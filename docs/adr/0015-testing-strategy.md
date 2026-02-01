# Testing strategy

**Status**: Accepted

## Context

We wanted to add tests (unit, integration, E2E) and needed to choose tooling, placement of tests, and how to run integration tests against a real database without a manually managed test DB.

## Decision

- **Unit and integration**: Use **Vitest** for speed and TypeScript/ESM support. Use cases receive `AppContext` (ADR 0011) and are testable in isolation with mocked repos.
- **E2E**: Use **Playwright** in a separate suite; Vitest does not run real browsers.
- **Unit test placement**: Colocated **`__tests__/`** folders next to the code under test (e.g. `src/modules/orders/use-cases/__tests__/deliver-order.test.ts`).
- **Integration DB**: Use **Testcontainers** (Postgres) so integration tests run against the same DB engine as production. Vitest `globalSetup` starts the container, runs Prisma migrations, sets `DATABASE_URL`; a setup file loads that URL into test workers.
- **E2E placement**: Root-level **`e2e/`** with `playwright.config.ts` at the project root.
- **Test utilities**: Root-level **`tests/utils/`** (mock app context, mock repository factories, `buildTestAppContext` for integration) and **`tests/setup/`** (Postgres container helper, globalSetup/teardown, load-database-url). Vitest alias **`@test-utils`** → `./tests/utils` so any test can import shared helpers.

## Consequences

- Unit and integration tests run with `npm run test` / `npm run test:run`. Integration tests require Docker for Testcontainers.
- E2E runs with `npm run test:e2e`; Playwright can start the dev server automatically.
- Shared test helpers live in one place; colocated unit tests stay close to source. Future changes (e.g. different E2E tooling) can supersede this ADR via the normal ADR process.

### Why we write the Testcontainers URL to a file

Vitest runs `globalSetup` in a **separate process** from the test workers. The container and its connection URI exist only in that process, so workers do not receive `process.env.DATABASE_URL` from globalSetup.

To give every worker the same database URL:

1. **globalSetup** (`tests/setup/global-setup.ts`) starts the Postgres container, gets its connection URI, and **writes it to `tests/setup/.database-url`** (gitignored). It then runs Prisma migrations using that URL and returns a teardown function that stops the container.
2. **setupFiles** run in **each worker** before tests. **`tests/setup/load-database-url.ts`** reads `tests/setup/.database-url` (when the file exists) and sets **`process.env.DATABASE_URL`** in that worker.

So the file is the bridge: globalSetup writes the URL once; workers read it and set `DATABASE_URL` so Prisma and `getAppContext()` connect to the same Testcontainers Postgres.
