# How we supersede an ADR

**Status**: Accepted

## Context

When a decision is replaced by a new one, we want to keep the history of what was decided and why, without leaving outdated ADRs appearing as the current “Accepted” decision.

## Decision

We do **not** delete or rewrite the old ADR. We:

1. Set the old ADR’s **Status** to `Superseded by [NNNN-new-slug](NNNN-new-slug.md)`.
2. Optionally add a short note at the top of the old ADR (e.g. “We later added X; see NNNN.”).
3. Keep the **new** ADR with **Status: Accepted**. In its Context or Decision we state that it supersedes the previous one (e.g. “This supersedes ADR 0003.”).

## Consequences

- The log of decisions stays intact; readers can see what changed and why.
- The new ADR is the single source of truth for the current decision. Anyone following “Accepted” ADRs will see the superseded one as inactive and follow the new link.
