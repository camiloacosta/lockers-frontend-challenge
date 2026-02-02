# dayjs for date formatting and manipulation

**Status**: Accepted

## Context

We need consistent date formatting and optional date manipulation (parsing, relative time, different formats) across the app. Native `Date` and `Intl` work for simple cases but become repetitive and inconsistent when we need multiple formats, locale handling, or relative time (“2 days ago”).

## Decision

We use **dayjs** as the standard library for date formatting and manipulation.

## Consequences

- **Small footprint**: dayjs is ~2KB min+gzip; we avoid heavy alternatives (e.g. Moment, Luxon) while keeping a familiar API.
- **Immutable**: Methods return new instances, which fits React and avoids accidental mutations.
- **Consistency**: One API for formatting (`dayjs(date).format('MMM D, YYYY')`), parsing, and relative time; we can centralize helpers in `src/lib/` if needed.
- **Plugins**: Timezone or custom parsing can be added via dayjs plugins if required later.
- **Usage**: Use dayjs wherever we format or manipulate dates in the UI (e.g. order creation date, list screens). Prefer a shared helper (e.g. `formatDate(date)`) in `src/lib/` for common formats so we can change format or locale in one place.
