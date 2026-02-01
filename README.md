# Rappi Lockers challenge

## Environment

- **`DATABASE_URL`** (required): PostgreSQL connection string for Prisma. Example: `postgresql://user:password@localhost:5432/database`.

Session handling (see `lib/session.ts`) uses JWT in a cookie and requires:

- **`SESSION_SECRET`** (required in production): Secret used to sign and verify the session JWT. Use a long, random string (e.g. 32+ characters).
- **`SESSION_MAX_AGE`** (optional): Session lifetime in seconds. Defaults to 7 days (604800) if unset.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Testing

- **Unit and integration tests** (Vitest): `npm run test` (watch) or `npm run test:run` (single run). Integration tests use [Testcontainers](https://node.testcontainers.org/) with a real Postgres container, so **Docker must be running** when you run the full suite.
- **E2E tests** (Playwright): `npm run test:e2e`. Playwright starts the dev server automatically unless one is already running. For the UI mode: `npm run test:e2e:ui`.

Test utilities (mock app context, mock repositories, Testcontainers Postgres setup) live under `tests/utils/` and `tests/setup/`. Tests import shared helpers via the `@test-utils` alias. Unit tests are colocated in `__tests__/` folders next to the code they test; E2E specs live in `e2e/`. See [docs/adr/0015-testing-strategy.md](docs/adr/0015-testing-strategy.md) for the full testing strategy.
