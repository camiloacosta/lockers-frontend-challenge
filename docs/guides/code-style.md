# Code Style

- No semicolons, double quotes, 2-space indent
- Import order: React > Next.js > Built-ins > Third-party > `@/` > Relative
- Server Components by default, `"use client"` when needed
- Server Actions with `"use server"`
- Zod: use named import `import { z } from "zod"` (not default import)
