"use client"

import { startTransition, useActionState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm, type Resolver } from "react-hook-form"
import { z } from "zod"

import { cn } from "@/lib/utils"
import { Button, Field, FieldError, FieldLabel, Input } from "."

const loginFormSchema = z.object({
  username: z.string().trim().min(1, "Username is required"),
})

export type LoginFormValues = z.infer<typeof loginFormSchema>

export interface LoginFormProps {
  action: (initialState: unknown, formData: FormData) => Promise<unknown>
  className?: string
}

export function LoginForm({ action, className, ...props }: LoginFormProps) {
  const [, formAction, isPending] = useActionState(action, {})

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginFormSchema) as Resolver<LoginFormValues>,
    defaultValues: { username: "" },
  })

  const handleSubmit = (values: LoginFormValues) => {
    const formData = new FormData()
    formData.set("username", values.username)
    startTransition(() => {
      console.log("submit", formData)
      formAction(formData)
    })
  }

  return (
    <form
      className={cn("space-y-6", className)}
      onSubmit={form.handleSubmit(handleSubmit)}
      {...props}
    >
      <Controller
        name="username"
        control={form.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor="username">Username</FieldLabel>
            <Input
              {...field}
              id="username"
              type="text"
              placeholder="Enter your username"
              autoComplete="username"
              aria-invalid={fieldState.invalid}
              disabled={isPending}
            />
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />

      <Button type="submit" className="w-full" disabled={isPending}>
        {isPending ? "Signing in…" : "Sign in"}
      </Button>
    </form>
  )
}
