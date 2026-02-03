# Rappi Lockers challenge

MVP for **Rappi Lockers**: users can choose a locker near their location as delivery address. Orders are assigned a locker slot when created; when the courier marks the order as delivered in the locker, the system generates a dynamic access code. The client can view order details (locker name, address, slot, access code) and complete the flow by entering the code.

**Admin:** Create and list lockers (name, address, coordinates). View orders and mark them as “delivered in locker”; when marked as delivered, the system generates the dynamic access code (the slot was assigned at order creation).

**Client:** Set location, see nearby lockers ordered by distance (only lockers with free slots), create an order, then see “My orders” and order detail (locker, slot, access code, unlock step).

## Architecture and key decisions

- **Stack:** Next.js 16 (App Router), React 19, TypeScript, Tailwind 4, shadcn/ui, React Hook Form, Zod. Backend: Prisma + PostgreSQL. Auth: JWT in HTTP-only cookies (jose).
- **One app, two entry points:** Client app (`/(client)/(app)/`) and admin dashboard (`/admin/(dashboard)/`) share the same codebase; middleware and layout separate routes and sessions.
- **Module structure:** Feature modules (`lockers`, `orders`, `auth`, `shared`) with `domain/`, `server/` (actions + queries), `ui/`, `contracts/`, and use cases where logic is non-trivial. Repositories live in `infra/repositories/` and are injected via `getAppContext()`.
- **Server actions and queries:** Mutations use server actions (e.g. create locker, create order, deliver order, complete order); reads use async server functions (queries). No REST API layer for this MVP.
- **Slot and access code:** A locker slot is assigned when the order is **created** (user selects a locker); only lockers with at least one free slot are shown in client app. When the admin marks an order as "delivered in locker", the system generates the dynamic access code (status → DELIVERED).
- **Order status flow:** IN_PROGRESS → DELIVERED (courier delivered to locker) → COMPLETED (client entered access code / picked up). This keeps “delivered to locker” and “collected by user” as distinct states.
- **Testing:** Vitest for unit and integration tests (Testcontainers for Postgres). Playwright for E2E. See [docs/adr/0015-testing-strategy.md](docs/adr/0015-testing-strategy.md) and [docs/guides/testing.md](docs/guides/testing.md).
- **ADRs:** Significant architecture and technology decisions are documented as [Architecture Decision Records](docs/adr/README.md) in `docs/adr/`.

### Additional documentation

- **[AGENTS.md](AGENTS.md)** — Canonical index for stack, structure, patterns, and links to ADRs and guides (useful for AI tools).
- **[ADR index](docs/adr/README.md)** — Architecture Decision Records for significant technical and product decisions.
- **[Guides](docs/guides/README.md)** — Practical guides: code style, forms, data transfer, repository conventions, routing, testing.

## Environment

Copy `.env.example` to `.env` and set the variables:

| Variable            | Required       | Description                                                                                    |
| ------------------- | -------------- | ---------------------------------------------------------------------------------------------- |
| `DATABASE_URL`      | Yes            | PostgreSQL connection string for Prisma. Must match the DB you run (see below).                |
| `POSTGRES_USER`     | Docker DB only | Username for the Docker Compose Postgres service. Default `user`.                              |
| `POSTGRES_PASSWORD` | Docker DB only | Password for the Docker Compose Postgres service. Default `password`.                          |
| `POSTGRES_DB`       | Docker DB only | Database name for the Docker Compose Postgres service. Default `database`.                     |
| `SESSION_SECRET`    | Yes            | Secret for signing/verifying the session JWT. Use a long, random string (e.g. 32+ characters). |
| `SESSION_MAX_AGE`   | Yes            | Session lifetime in seconds. Defaults to 604800 (7 days) if unset.                             |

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

Then open in your browser:

- **Client app** (select locker, create order, my orders): [http://localhost:3000](http://localhost:3000)
- **Admin dashboard** (lockers, orders, mark as delivered): [http://localhost:3000/admin](http://localhost:3000/admin)

## Testing

- **Unit and integration tests** (Vitest): `npm run test` (watch) or `npm run test:run` (single run). Integration tests use [Testcontainers](https://node.testcontainers.org/) with a real Postgres container, so **Docker must be running** when you run the full suite.
- **E2E tests** (Playwright): `npm run test:e2e`. Ensure the database is running first (e.g. `docker compose up -d` and `npm run db:migrate`). Playwright starts the dev server automatically unless one is already running.

Test utilities (mock app context, mock repositories, Testcontainers Postgres setup) live under `tests/utils/` and `tests/setup/`. Tests import shared helpers via the `@test-utils` alias. Unit tests are colocated in `__tests__/` folders next to the code they test; E2E specs live in `e2e/`. See [docs/adr/0015-testing-strategy.md](docs/adr/0015-testing-strategy.md) for the full testing strategy.
