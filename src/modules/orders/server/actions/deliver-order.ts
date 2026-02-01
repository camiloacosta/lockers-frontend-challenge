"use server"

import { revalidatePath } from "next/cache"
import { z } from "zod"

import { getAppContext } from "@/infra/get-app-context"
import { actionError, actionSuccess } from "@/lib/action-response"
import { normalizeZodErrors } from "@/lib/zod-errors"
import { OrderId } from "../../domain"
import { deliverOrder } from "../../use-cases/deliver-order"

const deliverOrderSchema = z.object({
  orderId: z
    .string()
    .trim()
    .min(1, "Order ID is required")
    .uuid("Invalid order ID"),
})

export const deliverOrderAction = async (
  _: unknown,
  formData: FormData,
): Promise<ReturnType<typeof actionSuccess> | ReturnType<typeof actionError>> => {
  const result = deliverOrderSchema.safeParse({
    orderId: formData.get("orderId"),
  })

  if (!result.success) {
    return actionError(normalizeZodErrors(result.error))
  }

  const orderId = OrderId.create(result.data.orderId)

  const ctx = await getAppContext()
  try {
    await deliverOrder(ctx, orderId)
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to mark order as delivered"
    return actionError({ _form: message })
  }

  revalidatePath("/admin/orders")
  return actionSuccess({})
}
