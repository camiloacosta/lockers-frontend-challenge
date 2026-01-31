"use client"

import { useActionState } from "react"
import { Package } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/shared/ui/components/button"
import { Field, FieldContent, FieldLabel } from "@/shared/ui/components/field"

export interface LoginFormProps {
  action: (initialState: unknown, formData: FormData) => Promise<unknown>
  className?: string
}

function LoginForm({ action, className, ...props }: LoginFormProps) {
  // @todo use state to display errors
  const [, formAction, isPending] = useActionState(action, {})

  return (
    <div className={cn("w-full max-w-sm space-y-8", className)}>
      <header className="flex flex-col items-center gap-3 text-center">
        <div className="flex size-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <Package className="size-6" aria-hidden />
        </div>
        <h1 className="text-xl font-semibold tracking-tight">Rappi Lockers</h1>
      </header>
      <form action={formAction} className="space-y-6" {...props}>
        {/* {formErrors && formErrors.length > 0 && (
          <FieldError errors={formErrors.map((message) => ({ message }))} />
        )} */}
        <Field>
          <FieldLabel htmlFor="username">Username</FieldLabel>
          <FieldContent>
            <input
              id="username"
              name="username"
              type="text"
              placeholder="Enter your username"
              autoComplete="username"
              className={cn(
                "flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-base shadow-sm transition-colors",
                "placeholder:text-muted-foreground",
                "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                "disabled:cursor-not-allowed disabled:opacity-50",
                "file:border-0 file:bg-transparent file:text-sm file:font-medium",
              )}
              required
            />
            {/* {usernameErrors && usernameErrors.length > 0 && (
              <FieldError
                errors={usernameErrors.map((message) => ({ message }))}
              />
            )} */}
          </FieldContent>
        </Field>

        <Button type="submit" className="w-full" disabled={isPending}>
          {isPending ? "Signing in…" : "Sign in"}
        </Button>
      </form>
    </div>
  )
}

export { LoginForm }
