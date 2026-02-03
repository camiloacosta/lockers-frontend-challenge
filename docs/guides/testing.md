# Testing guide

High-level choices (tooling, placement, integration DB) are in [ADR 0015 – Testing strategy](../adr/0015-testing-strategy.md). This guide covers how to write and run tests day to day.

## Vitest environment: Node vs DOM

Vitest is configured with **`environment: "node"`** (see `vitest.config.ts`). That means:

- By default, test files run in a **Node** environment: no `document`, no `window`, no browser APIs.
- That works well for server code, use cases, actions, and anything that doesn’t depend on the DOM.

## Testing React hooks (useState, useEffect, etc.)

React hooks and `@testing-library/react`’s `renderHook` need a **DOM-like environment**. Without it you get errors such as “document is not defined” or similar when running the test file.

**Solution:** run only those test files in a DOM environment by adding this at the **top of the file** (in a JSDoc comment):

```ts
/**
 * @vitest-environment happy-dom
 */
```

That directive tells Vitest to use the **happy-dom** environment for that file instead of the default `node`. Happy-dom provides a minimal DOM (`document`, `window`, etc.) so React can run and hooks can be tested.

**Example:** `src/modules/orders/ui/hooks/__tests__/use-near-lockers.test.ts` uses `@vitest-environment happy-dom` because it tests a hook with `useState`, `useEffect`, and `useCallback` via `renderHook`.

You only need this in test files that render React components or test hooks. The rest of the suite can keep using the default Node environment.

## Running tests

- **All tests:** `npm run test` (watch) or `npm run test:run` (single run).
- **One file:** `npm run test:run -- path/to/file.test.ts`.
- Integration tests require Docker (Testcontainers starts Postgres). See ADR 0015.
