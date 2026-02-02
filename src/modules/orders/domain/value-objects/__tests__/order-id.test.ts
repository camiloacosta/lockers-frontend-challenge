import { describe, expect, it } from "vitest"

import { OrderId } from "../order-id"

const validUuid = "550e8400-e29b-41d4-a716-446655440000"

describe("OrderId", () => {
  describe("create", () => {
    it("returns OrderId instance with correct value for valid UUID", () => {
      const id = OrderId.create(validUuid)
      expect(id).toBeInstanceOf(OrderId)
      expect(id.value).toBe(validUuid)
    })

    it("throws Invalid order id when value is not a UUID", () => {
      expect(() => OrderId.create("not-a-uuid")).toThrow("Invalid order id")
    })

    it("throws Invalid order id when value is empty string", () => {
      expect(() => OrderId.create("")).toThrow("Invalid order id")
    })

    it("throws Invalid order id when value is too short", () => {
      expect(() => OrderId.create("550e8400")).toThrow("Invalid order id")
    })
  })
})
