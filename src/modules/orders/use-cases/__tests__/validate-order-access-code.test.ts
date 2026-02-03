import { buildMockAppContext } from "@test-utils/app-context"
import { describe, expect, it, vi } from "vitest"

import { LockerId } from "@/modules/lockers/domain"
import { Coordinates } from "@/modules/shared/value-objects"
import { AccessCode, OrderId, OrderStatus, type Order } from "../../domain"
import { validateOrderAccessCode } from "../validate-order-access-code"

const ORDER_ID_UUID = "550e8400-e29b-41d4-a716-446655440001"
const LOCKER_ID_UUID = "550e8400-e29b-41d4-a716-446655440002"
const VALID_CODE = "123456"

function createOrder(overrides: Partial<Order> = {}): Order {
  return {
    id: ORDER_ID_UUID,
    userId: "user-1",
    status: OrderStatus.DELIVERED,
    address: "Calle 123",
    coordinates: Coordinates.create(4.1, -74.1),
    lockerId: LockerId.create(LOCKER_ID_UUID),
    lockerSlot: 1,
    accessCode: AccessCode.create(VALID_CODE),
    createdAt: new Date(),
    ...overrides,
  }
}

describe("validateOrderAccessCode", () => {
  it("does not throw when code matches and order is delivered and owned by user", async () => {
    const orderId = OrderId.create(ORDER_ID_UUID)
    const order = createOrder()
    const ctx = buildMockAppContext({
      orderRepository: {
        ...buildMockAppContext().orderRepository,
        find: vi.fn().mockResolvedValue(order),
      },
    })

    await expect(
      validateOrderAccessCode(ctx, {
        orderId,
        userId: "user-1",
        code: VALID_CODE,
      }),
    ).resolves.toBeUndefined()

    expect(ctx.orderRepository.find).toHaveBeenCalledWith(orderId)
  })

  it("accepts code with surrounding whitespace", async () => {
    const orderId = OrderId.create(ORDER_ID_UUID)
    const order = createOrder()
    const ctx = buildMockAppContext({
      orderRepository: {
        ...buildMockAppContext().orderRepository,
        find: vi.fn().mockResolvedValue(order),
      },
    })

    await expect(
      validateOrderAccessCode(ctx, {
        orderId,
        userId: "user-1",
        code: `  ${VALID_CODE}  `,
      }),
    ).resolves.toBeUndefined()
  })

  it("throws when code does not match", async () => {
    const orderId = OrderId.create(ORDER_ID_UUID)
    const order = createOrder()
    const ctx = buildMockAppContext({
      orderRepository: {
        ...buildMockAppContext().orderRepository,
        find: vi.fn().mockResolvedValue(order),
      },
    })

    await expect(
      validateOrderAccessCode(ctx, {
        orderId,
        userId: "user-1",
        code: "999999",
      }),
    ).rejects.toThrow("Invalid access code")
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
      validateOrderAccessCode(ctx, {
        orderId,
        userId: "user-1",
        code: VALID_CODE,
      }),
    ).rejects.toThrow("Order not found")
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
      validateOrderAccessCode(ctx, {
        orderId,
        userId: "other-user",
        code: VALID_CODE,
      }),
    ).rejects.toThrow("Order not found")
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
      validateOrderAccessCode(ctx, {
        orderId,
        userId: "user-1",
        code: VALID_CODE,
      }),
    ).rejects.toThrow("Order is not ready for unlock")
  })

  it("throws when order has no access code", async () => {
    const orderId = OrderId.create(ORDER_ID_UUID)
    const order = createOrder({ accessCode: null })
    const ctx = buildMockAppContext({
      orderRepository: {
        ...buildMockAppContext().orderRepository,
        find: vi.fn().mockResolvedValue(order),
      },
    })

    await expect(
      validateOrderAccessCode(ctx, {
        orderId,
        userId: "user-1",
        code: VALID_CODE,
      }),
    ).rejects.toThrow("Invalid access code")
  })
})
