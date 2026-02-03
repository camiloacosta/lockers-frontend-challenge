import type { AppContext } from "@/modules/shared/types"
import { OrderId, OrderStatus } from "../domain"

export async function validateOrderAccessCode(
  ctx: AppContext,
  { orderId, userId, code }: { orderId: OrderId; userId: string; code: string },
): Promise<void> {
  const order = await ctx.orderRepository.find(orderId)
  if (!order) {
    throw new Error("Order not found")
  }

  if (order.userId !== userId) {
    throw new Error("Order not found")
  }

  if (order.status !== OrderStatus.DELIVERED) {
    throw new Error("Order is not ready for unlock")
  }

  if (!order.accessCode) {
    throw new Error("Invalid access code")
  }

  const normalizedCode = code.trim()
  if (normalizedCode !== order.accessCode.value) {
    throw new Error("Invalid access code")
  }
}
