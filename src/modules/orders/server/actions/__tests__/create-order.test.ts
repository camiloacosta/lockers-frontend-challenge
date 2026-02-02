import { describe, expect, it, vi } from "vitest"

import { getSession } from "@/lib/session"
import { createOrderAction, createOrderSchema } from "../create-order"

vi.mock("@/lib/session", () => ({
  getSession: vi.fn(),
}))

const validPayload = {
  address: "Calle 123",
  lat: 4.6,
  lng: -74.0,
  lockerId: "550e8400-e29b-41d4-a716-446655440000",
}

describe("createOrderSchema", () => {
  it("parses valid payload", () => {
    const result = createOrderSchema.safeParse(validPayload)
    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data.address).toBe("Calle 123")
      expect(result.data.lat).toBe(4.6)
      expect(result.data.lng).toBe(-74.0)
      expect(result.data.lockerId).toBe(validPayload.lockerId)
    }
  })

  it("trims address and accepts non-empty string", () => {
    const result = createOrderSchema.safeParse({
      ...validPayload,
      address: "  Calle 123  ",
    })
    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data.address).toBe("Calle 123")
    }
  })

  it("fails when address is missing", () => {
    const result = createOrderSchema.safeParse({
      ...validPayload,
      address: undefined,
    })
    expect(result.success).toBe(false)
  })

  it("fails when address is empty string", () => {
    const result = createOrderSchema.safeParse({
      ...validPayload,
      address: "",
    })
    expect(result.success).toBe(false)
  })

  it("fails when address is only whitespace", () => {
    const result = createOrderSchema.safeParse({
      ...validPayload,
      address: "   ",
    })
    expect(result.success).toBe(false)
  })

  it("fails when lat is greater than 90", () => {
    const result = createOrderSchema.safeParse({
      ...validPayload,
      lat: 91,
    })
    expect(result.success).toBe(false)
  })

  it("fails when lat is less than -90", () => {
    const result = createOrderSchema.safeParse({
      ...validPayload,
      lat: -91,
    })
    expect(result.success).toBe(false)
  })

  it("fails when lng is greater than 180", () => {
    const result = createOrderSchema.safeParse({
      ...validPayload,
      lng: 181,
    })
    expect(result.success).toBe(false)
  })

  it("fails when lng is less than -180", () => {
    const result = createOrderSchema.safeParse({
      ...validPayload,
      lng: -181,
    })
    expect(result.success).toBe(false)
  })

  it("coerces string numbers to numbers", () => {
    const result = createOrderSchema.safeParse({
      address: "Calle 123",
      lat: "4.6",
      lng: "-74.0",
      lockerId: validPayload.lockerId,
    })
    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data.lat).toBe(4.6)
      expect(result.data.lng).toBe(-74.0)
    }
  })

  it("fails when lockerId is not a valid UUID", () => {
    const result = createOrderSchema.safeParse({
      ...validPayload,
      lockerId: "not-a-uuid",
    })
    expect(result.success).toBe(false)
  })

  it("fails when lockerId is empty", () => {
    const result = createOrderSchema.safeParse({
      ...validPayload,
      lockerId: "",
    })
    expect(result.success).toBe(false)
  })
})

describe("createOrderAction", () => {
  it("returns error when user is not logged in", async () => {
    vi.mocked(getSession).mockResolvedValue(null)

    const formData = new FormData()
    formData.set("address", validPayload.address)
    formData.set("lat", String(validPayload.lat))
    formData.set("lng", String(validPayload.lng))
    formData.set("lockerId", validPayload.lockerId)

    const result = await createOrderAction(null, formData)

    expect(result.ok).toBe(false)
    if (!result.ok) {
      expect(result.errors._form).toBe(
        "You must be logged in to create an order",
      )
    }
  })
})
