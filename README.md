# Rappi Lockers challenge

## Environment

- **`DATABASE_URL`** (required): PostgreSQL connection string for Prisma. Example: `postgresql://user:password@localhost:5432/database`.

Session handling (see `lib/session.ts`) uses JWT in a cookie and requires:

- **`SESSION_SECRET`** (required in production): Secret used to sign and verify the session JWT. Use a long, random string (e.g. 32+ characters).
- **`SESSION_MAX_AGE`** (optional): Session lifetime in seconds. Defaults to 7 days (604800) if unset.

## Getting Started

First, run the development server:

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
