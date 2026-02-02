"use server"

import { redirect } from "next/navigation"
import { z } from "zod"

import { actionError } from "@/lib/action-response"
import { createSession } from "@/lib/session"
import { normalizeZodErrors } from "@/lib/zod-errors"
import { UserRole } from "@/modules/shared/types"

export const clientLoginSchema = z.object({
  username: z.string().trim().min(1, "Username is required"),
})

export async function clientLogin(_: unknown, formData: FormData) {
  const result = clientLoginSchema.safeParse({
    username: formData.get("username"),
  })

  if (!result.success) {
    return actionError(normalizeZodErrors(result.error))
  }

  const { username } = result.data
  await createSession({
    userId: username,
    role: UserRole.USER,
  })

  redirect("/orders")
}
