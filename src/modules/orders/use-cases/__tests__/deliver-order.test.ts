import { describe, expect, it, vi } from "vitest"

import { LockerId } from "@/modules/lockers/domain"
import { Coordinates } from "@/modules/shared/value-objects"
import { buildMockAppContext } from "@test-utils/app-context"
import { AccessCode, OrderId, OrderStatus } from "../../domain"
import type { Order } from "../../domain"
import { deliverOrder } from "../deliver-order"

const ORDER_ID_UUID = "550e8400-e29b-41d4-a716-446655440001"
const LOCKER_ID_UUID = "550e8400-e29b-41d4-a716-446655440002"

function createOrder(overrides: Partial<Order> = {}): Order {
  return {
    id: ORDER_ID_UUID,
    userId: "user-1",
    status: OrderStatus.IN_PROGRESS,
    address: "Calle 123",
    coordinates: Coordinates.create(4.1, -74.1),
    lockerId: LockerId.create(LOCKER_ID_UUID),
    lockerSlot: 1,
    accessCode: null,
    ...overrides,
  }
}

describe("deliverOrder", () => {
  it("updates order status and sets access code when order exists and is in progress", async () => {
    const orderId = OrderId.create(ORDER_ID_UUID)
    const order = createOrder({ status: OrderStatus.IN_PROGRESS })
    const ctx = buildMockAppContext({
      orderRepository: {
        ...buildMockAppContext().orderRepository,
        find: vi.fn().mockResolvedValue(order),
        updateStatus: vi.fn().mockResolvedValue(undefined),
        setAccessCode: vi.fn().mockResolvedValue(undefined),
      },
    })

    await deliverOrder(ctx, orderId)

    expect(ctx.orderRepository.find).toHaveBeenCalledWith(orderId)
    expect(ctx.orderRepository.updateStatus).toHaveBeenCalledWith(
      orderId,
      OrderStatus.DELIVERED,
    )
    expect(ctx.orderRepository.setAccessCode).toHaveBeenCalledWith(
      orderId,
      expect.any(AccessCode),
    )
  })

  it("throws when order is not found", async () => {
    const orderId = OrderId.create(ORDER_ID_UUID)
    const ctx = buildMockAppContext({
      orderRepository: {
        ...buildMockAppContext().orderRepository,
        find: vi.fn().mockResolvedValue(null),
      },
    })

    await expect(deliverOrder(ctx, orderId)).rejects.toThrow("Order not found")

    expect(ctx.orderRepository.updateStatus).not.toHaveBeenCalled()
    expect(ctx.orderRepository.setAccessCode).not.toHaveBeenCalled()
  })

  it("throws when order status is not in progress", async () => {
    const orderId = OrderId.create(ORDER_ID_UUID)
    const order = createOrder({ status: OrderStatus.DELIVERED })
    const ctx = buildMockAppContext({
      orderRepository: {
        ...buildMockAppContext().orderRepository,
        find: vi.fn().mockResolvedValue(order),
      },
    })

    await expect(deliverOrder(ctx, orderId)).rejects.toThrow(
      "Order can only be marked as delivered when in progress",
    )

    expect(ctx.orderRepository.updateStatus).not.toHaveBeenCalled()
    expect(ctx.orderRepository.setAccessCode).not.toHaveBeenCalled()
  })
})
