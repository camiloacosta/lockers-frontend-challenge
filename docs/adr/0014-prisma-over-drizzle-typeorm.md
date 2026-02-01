# Prisma over Drizzle and TypeORM

**Status**: Accepted

## Context

We needed an ORM or query builder for PostgreSQL that fits our stack (Next.js, TypeScript) and our repository pattern. We considered Prisma, Drizzle, and TypeORM. For the MVP, speed of implementation and ergonomics mattered more than minimal bundle size or maximum flexibility.

## Decision

We use Prisma. We did not choose Drizzle or TypeORM for the MVP because Prisma allowed us to get schema, migrations, and typed client in place faster.

## Consequences

- We get a single schema (`src/infra/prisma/schema.prisma`), generated client, and migration workflow. Repository implementations in `src/infra/repositories/` use the Prisma client.
- We accept Prisma’s runtime and bundle footprint; we can revisit with a new ADR if we need a lighter or different abstraction later.
- If we later decide to switch to Drizzle or TypeORM, we would document that in a new ADR and mark this one as superseded.
