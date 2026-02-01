"use server"

import { redirect } from "next/navigation"
import { z } from "zod"

import { actionError } from "@/lib/action-response"
import { normalizeZodErrors } from "@/lib/zod-errors"
import { createSession } from "@/lib/session"
import { UserRole } from "@/modules/shared/types"

const adminLoginSchema = z.object({
  username: z.string().trim().min(1, "Username is required"),
})

export async function adminLogin(_: unknown, formData: FormData) {
  const result = adminLoginSchema.safeParse({
    username: formData.get("username"),
  })

  if (!result.success) {
    return actionError(normalizeZodErrors(result.error))
  }

  const { username } = result.data
  await createSession({
    userId: username,
    role: UserRole.ADMIN,
    path: "/admin",
  })

  redirect("/admin")
}
