# Rappi Lockers challenge

## Environment

Copy `.env.example` to `.env` and set the variables:

| Variable | Required | Description |
| -------- | -------- | ----------- |
| `DATABASE_URL` | Yes | PostgreSQL connection string for Prisma. Must match the DB you run (see below). |
| `POSTGRES_USER` | Docker DB only | Username for the Docker Compose Postgres service. Default `user`. |
| `POSTGRES_PASSWORD` | Docker DB only | Password for the Docker Compose Postgres service. Default `password`. |
| `POSTGRES_DB` | Docker DB only | Database name for the Docker Compose Postgres service. Default `database`. |
| `SESSION_SECRET` | Yes | Secret for signing/verifying the session JWT. Use a long, random string (e.g. 32+ characters). |
| `SESSION_MAX_AGE` | Yes | Session lifetime in seconds. Defaults to 604800 (7 days) if unset. |

## Database (Docker)

To run only PostgreSQL with Docker Compose (no app in the compose):

```bash
docker compose up -d
```

The `db` service reads `POSTGRES_USER`, `POSTGRES_PASSWORD`, and `POSTGRES_DB` from `.env` (only used by Docker Compose for the container). Defaults are `user` / `password` / `database` on port `5432`. Set `DATABASE_URL=postgresql://user:password@localhost:5432/database` in your `.env` so the app connects to that DB (or use the same values as your `POSTGRES_*` vars).

Apply migrations:

```bash
npm run db:migrate
```

To stop the database: `docker compose down`.

## Getting Started

With the database running and `.env` set, start the development server:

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
