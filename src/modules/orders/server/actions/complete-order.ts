"use server"

import { revalidatePath } from "next/cache"
import { z } from "zod"

import { getAppContext } from "@/infra/get-app-context"
import { actionError, actionSuccess } from "@/lib/action-response"
import { OrderId } from "../../domain"
import { completeOrder } from "../../use-cases/complete-order"

const completeOrderSchema = z.object({
  orderId: z
    .string()
    .trim()
    .min(1, "Order ID is required")
    .uuid("Invalid order ID"),
})

export const completeOrderAction = async (
  _: unknown,
  formData: FormData,
): Promise<ReturnType<typeof actionSuccess> | ReturnType<typeof actionError>> => {
  const result = completeOrderSchema.safeParse({
    orderId: formData.get("orderId"),
  })

  if (!result.success) {
    const errors: { orderId?: string } = {}
    const orderIdIssue = result.error.issues.find((i) => i.path[0] === "orderId")
    if (orderIdIssue) errors.orderId = orderIdIssue.message
    return actionError(errors)
  }

  const orderId = OrderId.create(result.data.orderId)

  const ctx = await getAppContext()
  try {
    await completeOrder(ctx, orderId)
  } catch (error) {
    const message = error instanceof Error ? error.message : "Failed to complete order"
    return actionError({ _form: message })
  }

  revalidatePath("/admin/orders")
  return actionSuccess({})
}
