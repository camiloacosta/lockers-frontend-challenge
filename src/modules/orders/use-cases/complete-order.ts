import type { AppContext } from "@/modules/shared/types"
import { OrderId, OrderStatus } from "../domain"

export async function completeOrder(
  ctx: AppContext,
  { orderId, userId }: { orderId: OrderId; userId: string },
): Promise<void> {
  const order = await ctx.orderRepository.find(orderId)
  if (!order) {
    throw new Error("Order not found")
  }

  if (order.userId !== userId) {
    throw new Error("Order not found")
  }

  if (order.status !== OrderStatus.DELIVERED) {
    throw new Error("Order can only be completed when delivered to locker")
  }

  await ctx.orderRepository.updateStatus(orderId, OrderStatus.COMPLETED)
}
