import type { AppContext } from "@/modules/shared/types"
import { OrderId } from "../domain"
import type { OrderDetailView } from "../types"

export async function getClientOrderDetail(
  ctx: AppContext,
  { orderId, userId }: { orderId: OrderId; userId: string },
): Promise<OrderDetailView | null> {
  const order = await ctx.orderRepository.find(orderId)
  if (!order || order.userId !== userId) return null

  const locker = await ctx.lockerRepository.get(order.lockerId)
  if (!locker) return null

  return {
    id: order.id,
    address: order.address,
    lockerName: locker.name,
    lockerSlot: order.lockerSlot,
    status: order.status,
    createdAt: order.createdAt,
    accessCode: order.accessCode?.value ?? null,
  }
}
