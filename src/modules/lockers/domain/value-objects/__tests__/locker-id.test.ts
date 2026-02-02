import { describe, expect, it } from "vitest"

import { LockerId } from "../locker-id"

const validUuid = "550e8400-e29b-41d4-a716-446655440000"

describe("LockerId", () => {
  describe("create", () => {
    it("returns LockerId instance with correct value for valid UUID", () => {
      const id = LockerId.create(validUuid)
      expect(id).toBeInstanceOf(LockerId)
      expect(id.value).toBe(validUuid)
    })

    it("throws Invalid locker id when value is not a UUID", () => {
      expect(() => LockerId.create("not-a-uuid")).toThrow("Invalid locker id")
    })

    it("throws Invalid locker id when value is empty string", () => {
      expect(() => LockerId.create("")).toThrow("Invalid locker id")
    })

    it("throws Invalid locker id when value is too short", () => {
      expect(() => LockerId.create("550e8400")).toThrow("Invalid locker id")
    })
  })
})
