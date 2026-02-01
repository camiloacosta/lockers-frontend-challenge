import { type ZodError } from "zod"

export function normalizeZodErrors(
  error: ZodError,
): Record<string, string> {
  const errors: Record<string, string> = {}
  for (const issue of error.issues) {
    const key = issue.path.length > 0 ? issue.path.join(".") : "_form"
    if (!errors[key]) errors[key] = issue.message
  }
  return errors
}
