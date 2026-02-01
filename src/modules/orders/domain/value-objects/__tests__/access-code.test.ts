import { describe, expect, it, vi } from "vitest"

import { AccessCode } from "../access-code"

vi.mock("@/lib/random", () => ({
  randomCodeNumber: vi.fn().mockReturnValue("123456"),
}))

describe("AccessCode", () => {
  describe("create", () => {
    it("returns AccessCode when value is 6 digits", () => {
      const code = AccessCode.create("123456")
      expect(code).toBeInstanceOf(AccessCode)
      expect(code.value).toBe("123456")
    })

    it("throws when value is not 6 digits", () => {
      expect(() => AccessCode.create("12345")).toThrow("Invalid access code")
      expect(() => AccessCode.create("1234567")).toThrow("Invalid access code")
      expect(() => AccessCode.create("abc123")).toThrow("Invalid access code")
      expect(() => AccessCode.create("")).toThrow("Invalid access code")
    })
  })

  describe("generate", () => {
    it("returns AccessCode with value from randomCodeNumber", async () => {
      const { randomCodeNumber } = await import("@/lib/random")
      const code = AccessCode.generate()
      expect(code).toBeInstanceOf(AccessCode)
      expect(code.value).toBe("123456")
      expect(randomCodeNumber).toHaveBeenCalledWith(6)
    })
  })
})
