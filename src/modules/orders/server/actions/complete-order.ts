"use server"

import { revalidatePath } from "next/cache"
import { z } from "zod"

import { getAppContext } from "@/infra/get-app-context"
import { actionError, actionSuccess } from "@/lib/action-response"
import { getSession } from "@/lib/session"
import { normalizeZodErrors } from "@/lib/zod-errors"
import { OrderId } from "../../domain"
import { completeOrder } from "../../use-cases/complete-order"
import { validateOrderAccessCode } from "../../use-cases/validate-order-access-code"

const completeOrderSchema = z.object({
  orderId: z
    .string()
    .trim()
    .min(1, "Order ID is required")
    .uuid("Invalid order ID"),
  accessCode: z
    .string()
    .trim()
    .regex(/^[0-9]{6}$/, "Access code must be 6 digits"),
})

export const completeOrderAction = async (
  _: unknown,
  formData: FormData,
): Promise<
  ReturnType<typeof actionSuccess> | ReturnType<typeof actionError>
> => {
  const session = await getSession()
  if (!session) {
    return actionError({ _form: "You must be logged in to complete the order" })
  }

  const result = completeOrderSchema.safeParse({
    orderId: formData.get("orderId"),
    accessCode: formData.get("accessCode"),
  })

  if (!result.success) {
    return actionError(normalizeZodErrors(result.error))
  }

  const orderId = OrderId.create(result.data.orderId)
  const ctx = await getAppContext()

  try {
    await validateOrderAccessCode(ctx, {
      orderId,
      userId: session.userId,
      code: result.data.accessCode,
    })
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Invalid access code"
    return actionError({ _form: message })
  }

  try {
    await completeOrder(ctx, { orderId, userId: session.userId })
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to complete order"
    return actionError({ _form: message })
  }

  revalidatePath(`/orders/${result.data.orderId}`)
  return actionSuccess({})
}
