# Action response helper

**Status**: Accepted

## Context

We need a consistent, type-safe shape for the result of server actions: success with data vs failure with validation or other errors. The client (forms, toasts) should be able to narrow on one shape without ad-hoc conventions.

## Decision

We use a discriminated union type `ActionResponse<TData, TErrors>` and helpers `actionSuccess` and `actionError` defined in `src/lib/action-response.ts`:

- Success: `{ ok: true, data: TData }`
- Failure: `{ ok: false, errors: TErrors }`

Server actions that return to the client use this type; the client checks `ok` and then uses `data` or `errors`.

## Consequences

- Client code can narrow on `ok`; form state and toasts can rely on a single contract.
- Validation errors and other failures are structured (e.g. field-keyed errors) via the `TErrors` generic.
