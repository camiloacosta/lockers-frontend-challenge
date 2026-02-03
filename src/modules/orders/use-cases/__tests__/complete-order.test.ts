import { buildMockAppContext } from "@test-utils/app-context"
import { describe, expect, it, vi } from "vitest"

import { LockerId } from "@/modules/lockers/domain"
import { Coordinates } from "@/modules/shared/value-objects"
import { AccessCode, OrderId, OrderStatus, type Order } from "../../domain"
import { completeOrder } from "../complete-order"

const ORDER_ID_UUID = "550e8400-e29b-41d4-a716-446655440001"
const LOCKER_ID_UUID = "550e8400-e29b-41d4-a716-446655440002"

function createOrder(overrides: Partial<Order> = {}): Order {
  return {
    id: ORDER_ID_UUID,
    userId: "user-1",
    status: OrderStatus.DELIVERED,
    address: "Calle 123",
    coordinates: Coordinates.create(4.1, -74.1),
    lockerId: LockerId.create(LOCKER_ID_UUID),
    lockerSlot: 1,
    accessCode: AccessCode.create("123456"),
    createdAt: new Date(),
    ...overrides,
  }
}

describe("completeOrder", () => {
  it("updates order status to completed when order exists, is delivered and owned by user", async () => {
    const orderId = OrderId.create(ORDER_ID_UUID)
    const order = createOrder({ status: OrderStatus.DELIVERED })
    const ctx = buildMockAppContext({
      orderRepository: {
        ...buildMockAppContext().orderRepository,
        find: vi.fn().mockResolvedValue(order),
        updateStatus: vi.fn().mockResolvedValue(undefined),
      },
    })

    await completeOrder(ctx, { orderId, userId: "user-1" })

    expect(ctx.orderRepository.find).toHaveBeenCalledWith(orderId)
    expect(ctx.orderRepository.updateStatus).toHaveBeenCalledWith(
      orderId,
      OrderStatus.COMPLETED,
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

    await expect(
      completeOrder(ctx, { orderId, userId: "user-1" }),
    ).rejects.toThrow("Order not found")

    expect(ctx.orderRepository.updateStatus).not.toHaveBeenCalled()
  })

  it("throws when order belongs to another user", async () => {
    const orderId = OrderId.create(ORDER_ID_UUID)
    const order = createOrder({ userId: "user-1" })
    const ctx = buildMockAppContext({
      orderRepository: {
        ...buildMockAppContext().orderRepository,
        find: vi.fn().mockResolvedValue(order),
      },
    })

    await expect(
      completeOrder(ctx, { orderId, userId: "other-user" }),
    ).rejects.toThrow("Order not found")

    expect(ctx.orderRepository.updateStatus).not.toHaveBeenCalled()
  })

  it("throws when order status is not delivered", async () => {
    const orderId = OrderId.create(ORDER_ID_UUID)
    const order = createOrder({ status: OrderStatus.IN_PROGRESS })
    const ctx = buildMockAppContext({
      orderRepository: {
        ...buildMockAppContext().orderRepository,
        find: vi.fn().mockResolvedValue(order),
      },
    })

    await expect(
      completeOrder(ctx, { orderId, userId: "user-1" }),
    ).rejects.toThrow("Order can only be completed when delivered to locker")

    expect(ctx.orderRepository.updateStatus).not.toHaveBeenCalled()
  })
})
