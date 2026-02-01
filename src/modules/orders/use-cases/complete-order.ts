import { AppContext } from "@/modules/shared/types"
import { AccessCode, OrderId, OrderStatus } from "../domain"

export async function completeOrder(
  ctx: AppContext,
  orderId: OrderId,
): Promise<void> {
  const order = await ctx.orderRepository.find(orderId)
  if (!order) {
    throw new Error("Order not found")
  }

  if (order.status !== OrderStatus.IN_PROGRESS) {
    throw new Error("Order can only be completed when in progress")
  }

  await ctx.orderRepository.updateStatus(orderId, OrderStatus.COMPLETED)
  const accessCode = AccessCode.generate()
  await ctx.orderRepository.setAccessCode(orderId, accessCode)
}
