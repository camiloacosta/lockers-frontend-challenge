# Why Next.js

**Status**: Accepted

## Context

We need a full-stack, React-based app with server-side rendering and streaming, good developer experience, and a clear deployment story. The app will serve both admin and client-facing flows with server-side mutations and queries.

## Decision

We use Next.js (App Router) as the single framework for the project.

## Consequences

- We get App Router, React Server Components (RSC), and Server Actions in one codebase.
- The team must know Next conventions (routing, layouts, server vs client components).
- We rely on the Next.js ecosystem and release cycle for framework updates.
