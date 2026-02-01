import { describe, expect, it } from "vitest"

import { db } from "@/infra/db"
import { Coordinates } from "@/modules/shared/value-objects"
import { buildTestAppContext } from "@test-utils/app-context"
import { OrderId, OrderStatus } from "../../domain"
import { deliverOrder } from "../deliver-order"

describe("deliverOrder (integration)", () => {
  it("updates order status and sets access code against real DB", async () => {
    const ctx = await buildTestAppContext()

    const locker = await ctx.lockerRepository.create({
      name: "Integration Test Locker",
      address: "Calle 123",
      coordinates: Coordinates.create(4.1, -74.1),
      slots: 5,
    })

    const orderRecord = await db.order.create({
      data: {
        userId: "test-user",
        status: OrderStatus.IN_PROGRESS,
        address: "Calle 456",
        lat: 4.1,
        lng: -74.1,
        locker: { connect: { id: locker.id.value } },
        lockerSlot: 1,
        accessCode: "000000", // placeholder; deliverOrder will set the real code
      },
    })

    const orderId = OrderId.create(orderRecord.id)
    await deliverOrder(ctx, orderId)

    const updated = await ctx.orderRepository.find(orderId)
    expect(updated).not.toBeNull()
    expect(updated!.status).toBe(OrderStatus.DELIVERED)
    expect(updated!.accessCode).not.toBeNull()
    expect(updated!.accessCode!.value).toMatch(/^[0-9]{6}$/)
  })
})
