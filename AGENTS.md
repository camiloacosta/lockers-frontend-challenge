# AGENTS.md

IMPORTANT: Prefer retrieval-led reasoning. Link to docs and ADRs for details.

**Maintenance:** When adding a new ADR or guide, add a link to it in the relevant section below so AGENTS.md stays the canonical index.

## 01 - Stack

Next.js 16 (App Router), React 19, TypeScript, Tailwind 4, shadcn/ui, React Hook Form, Zod, JWT (jose), dayjs (dates)

- [Why Next.js](docs/adr/0001-why-next.md) | [Why shadcn](docs/adr/0004-why-shadcn.md) | [JWT & jose](docs/adr/0005-jwt-cookies-jose.md) | [Prisma](docs/adr/0014-prisma-over-drizzle-typeorm.md) | [dayjs for dates](docs/adr/0017-dayjs-for-dates.md)

## 02 - Commands

- Install: `npm install`
- Dev: `npm run dev`
- Build: `npm run build`
- Lint: `npm run lint`
- Format: `npm run format`
- Test: `npm run test` / `npm run test:run` (Vitest; Docker required for integration)
- E2E: `npm run test:e2e` / `npm run test:e2e:ui` (Playwright)

## 03 - Structure

- [Module folder structure](docs/adr/0006-module-folder-structure.md)
- [Shared inside modules](docs/adr/0007-shared-inside-modules.md)
- [ui/components vs ui/screens](docs/adr/0012-ui-components-vs-screens.md)
- [Routing and protected routes](docs/guides/routing.md)

## 04 - Code Style

- [Code style guide](docs/guides/code-style.md)

## 05 - Patterns

- `ActionResponse<TData, TErrors>` – [ADR 0010](docs/adr/0010-action-response-helper.md)
- `cn()` for conditional classes; Zod for validation
- JWT sessions in HTTP-only cookies – [ADR 0005](docs/adr/0005-jwt-cookies-jose.md) | [Single session cookie](docs/adr/0016-single-session-cookie.md)
- Client-side polling: GET API route + `fetch` (not server action in a loop) – [ADR 0019](docs/adr/0019-client-polling-get-api-route.md)
- Barrel files: `index.ts` in subfolders (domain/, ui/), not module root

### Data Transfer

- [Data transfer guide](docs/guides/data-transfer.md)

### Forms

- [Forms guide](docs/guides/forms.md)

### Repositories

- [Repository conventions](docs/guides/repository-conventions.md) | [ADR 0008](docs/adr/0008-repositories-app-context.md)

### Use Cases

- [Use cases vs direct repository](docs/adr/0011-use-cases-vs-repository.md)

### Testing

- [Testing strategy](docs/adr/0015-testing-strategy.md) – Vitest (unit + integration), Playwright (E2E), Testcontainers (Postgres), `tests/utils/` and `tests/setup/`, `@test-utils` alias
- [Testing guide](docs/guides/testing.md) – Vitest environment (node vs happy-dom), testing React hooks with `@vitest-environment happy-dom`

## 06 - Reference

- [ADR index](docs/adr/README.md)
- [Guides](docs/guides/README.md)
