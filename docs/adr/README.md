# Architecture Decision Records (ADRs)

This folder contains Architecture Decision Records for the Rappi Lockers project. Each ADR documents a significant technical or architectural decision.

For current code conventions and structure, see [AGENTS.md](../../AGENTS.md) and [docs/guides](../guides/).

## Numbering and naming

- **Format**: `NNNN-short-slug.md` (e.g. `0001-why-next.md`)
- **Numbering**: Sequential (0001, 0002, …). Do not renumber existing ADRs when adding new ones.

## Status

We use three statuses:

| Status                                      | Meaning                                                          |
| ------------------------------------------- | ---------------------------------------------------------------- |
| **Proposed**                                | Draft; under discussion, not yet decided.                        |
| **Accepted**                                | Decision is final and in effect.                                 |
| **Superseded by [NNNN-slug](NNNN-slug.md)** | Replaced by another ADR; the linked ADR is the current decision. |

New ADRs start as **Proposed**. When the decision is agreed, set the status to **Accepted**. When a decision is replaced, set the old ADR to **Superseded by …** and add the new ADR as **Accepted**. See [0013-adr-superseded-status.md](0013-adr-superseded-status.md) for the full process.

## Template

Each ADR uses this structure:

- **Title** (H1)
- **Status**: Proposed | Accepted | Superseded by [NNNN-slug](NNNN-slug.md)
- **Context** – What problem or situation led to this decision
- **Decision** – What we decided
- **Consequences** – Benefits, drawbacks, follow-ups

## Index

| #    | ADR                                                                          | Title                                                    |
| ---- | ---------------------------------------------------------------------------- | -------------------------------------------------------- |
| 0001 | [0001-why-next.md](0001-why-next.md)                                         | Why Next.js                                              |
| 0002 | [0002-one-app-client-admin.md](0002-one-app-client-admin.md)                 | One app for client and admin                             |
| 0003 | [0003-server-actions-vs-api.md](0003-server-actions-vs-api.md)               | Server Actions vs external API                           |
| 0004 | [0004-why-shadcn.md](0004-why-shadcn.md)                                     | Why shadcn                                               |
| 0005 | [0005-jwt-cookies-jose.md](0005-jwt-cookies-jose.md)                         | JWT in cookies and jose                                  |
| 0006 | [0006-module-folder-structure.md](0006-module-folder-structure.md)           | Module folder structure                                  |
| 0007 | [0007-shared-inside-modules.md](0007-shared-inside-modules.md)               | Move shared to modules/shared                            |
| 0008 | [0008-repositories-app-context.md](0008-repositories-app-context.md)         | Repositories and App Context                             |
| 0009 | [0009-actions-and-queries.md](0009-actions-and-queries.md)                   | Actions and queries                                      |
| 0010 | [0010-action-response-helper.md](0010-action-response-helper.md)             | Action response helper                                   |
| 0011 | [0011-use-cases-vs-repository.md](0011-use-cases-vs-repository.md)           | Use cases vs direct repository                           |
| 0012 | [0012-ui-components-vs-screens.md](0012-ui-components-vs-screens.md)         | ui/components vs ui/screens                              |
| 0013 | [0013-adr-superseded-status.md](0013-adr-superseded-status.md)               | How we supersede an ADR                                  |
| 0014 | [0014-prisma-over-drizzle-typeorm.md](0014-prisma-over-drizzle-typeorm.md)   | Prisma over Drizzle and TypeORM                          |
| 0015 | [0015-testing-strategy.md](0015-testing-strategy.md)                         | Testing strategy                                         |
| 0016 | [0016-single-session-cookie.md](0016-single-session-cookie.md)               | Single session cookie (no simultaneous client and admin) |
| 0017 | [0017-dayjs-for-dates.md](0017-dayjs-for-dates.md)                           | dayjs for date formatting and manipulation               |
| 0018 | [0018-lockers-distance-sort-in-app.md](0018-lockers-distance-sort-in-app.md) | Lockers distance sort in application (not in DB)         |
| 0019 | [0019-client-polling-get-api-route.md](0019-client-polling-get-api-route.md) | Client-side polling via GET API route                    |

## Related guides

For how-to guides (code style, forms, data transfer, repository conventions), see [docs/guides](../guides/).
