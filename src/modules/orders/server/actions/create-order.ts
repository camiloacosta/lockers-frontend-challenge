"use server"

import { revalidatePath } from "next/cache"
import { z } from "zod"

import { getAppContext } from "@/infra/get-app-context"
import { actionError, actionSuccess } from "@/lib/action-response"
import { getSession } from "@/lib/session"
import { normalizeZodErrors } from "@/lib/zod-errors"

export const createOrderSchema = z.object({
  address: z.string().trim().min(1, "Address is required"),
  lat: z.coerce
    .number()
    .min(-90, "Latitude must be between -90 and 90")
    .max(90, "Latitude must be between -90 and 90"),
  lng: z.coerce
    .number()
    .min(-180, "Longitude must be between -180 and 180")
    .max(180, "Longitude must be between -180 and 180"),
  lockerId: z.uuid("Invalid locker").min(1, "Please select a locker"),
})

export type CreateOrderFormData = z.infer<typeof createOrderSchema>

export async function createOrderAction(
  _: unknown,
  formData: FormData,
): Promise<
  | ReturnType<typeof actionSuccess<{ orderId: string }>>
  | ReturnType<typeof actionError<Record<string, string>>>
> {
  const session = await getSession()
  if (!session) {
    return actionError({ _form: "You must be logged in to create an order" })
  }

  const result = createOrderSchema.safeParse({
    address: formData.get("address"),
    lat: formData.get("lat"),
    lng: formData.get("lng"),
    lockerId: formData.get("lockerId"),
  })

  if (!result.success) {
    return actionError(normalizeZodErrors(result.error))
  }

  const ctx = await getAppContext()
  const order = await ctx.orderRepository.create({
    userId: session.userId,
    address: result.data.address,
    lat: result.data.lat,
    lng: result.data.lng,
    lockerId: result.data.lockerId,
    lockerSlot: 0,
  })

  revalidatePath("/orders")
  return actionSuccess({ orderId: order.id })
}
