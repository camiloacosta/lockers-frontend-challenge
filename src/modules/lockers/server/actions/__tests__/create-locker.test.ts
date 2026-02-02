import { describe, expect, it } from "vitest"

import { createLockerSchema } from "../create-locker"

const validPayload = {
  name: "Test Locker",
  address: "Calle 123",
  coordinates: {
    latitude: 4.6,
    longitude: -74.0,
  },
  slots: 5,
}

describe("createLockerSchema", () => {
  it("parses valid payload", () => {
    const result = createLockerSchema.safeParse(validPayload)
    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data.name).toBe("Test Locker")
      expect(result.data.address).toBe("Calle 123")
      expect(result.data.coordinates.latitude).toBe(4.6)
      expect(result.data.coordinates.longitude).toBe(-74.0)
      expect(result.data.slots).toBe(5)
    }
  })

  it("trims name and address and accepts non-empty strings", () => {
    const result = createLockerSchema.safeParse({
      ...validPayload,
      name: "  Test Locker  ",
      address: "  Calle 123  ",
    })
    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data.name).toBe("Test Locker")
      expect(result.data.address).toBe("Calle 123")
    }
  })

  it("fails when name is missing", () => {
    const result = createLockerSchema.safeParse({
      ...validPayload,
      name: undefined,
    })
    expect(result.success).toBe(false)
  })

  it("fails when name is empty string", () => {
    const result = createLockerSchema.safeParse({
      ...validPayload,
      name: "",
    })
    expect(result.success).toBe(false)
  })

  it("fails when address is empty string", () => {
    const result = createLockerSchema.safeParse({
      ...validPayload,
      address: "",
    })
    expect(result.success).toBe(false)
  })

  it("fails when latitude is greater than 90", () => {
    const result = createLockerSchema.safeParse({
      ...validPayload,
      coordinates: { ...validPayload.coordinates, latitude: 91 },
    })
    expect(result.success).toBe(false)
  })

  it("fails when latitude is less than -90", () => {
    const result = createLockerSchema.safeParse({
      ...validPayload,
      coordinates: { ...validPayload.coordinates, latitude: -91 },
    })
    expect(result.success).toBe(false)
  })

  it("fails when longitude is greater than 180", () => {
    const result = createLockerSchema.safeParse({
      ...validPayload,
      coordinates: { ...validPayload.coordinates, longitude: 181 },
    })
    expect(result.success).toBe(false)
  })

  it("fails when longitude is less than -180", () => {
    const result = createLockerSchema.safeParse({
      ...validPayload,
      coordinates: { ...validPayload.coordinates, longitude: -181 },
    })
    expect(result.success).toBe(false)
  })

  it("coerces string numbers to numbers for coordinates and slots", () => {
    const result = createLockerSchema.safeParse({
      name: "Test Locker",
      address: "Calle 123",
      coordinates: {
        latitude: "4.6",
        longitude: "-74.0",
      },
      slots: "5",
    })
    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data.coordinates.latitude).toBe(4.6)
      expect(result.data.coordinates.longitude).toBe(-74.0)
      expect(result.data.slots).toBe(5)
    }
  })

  it("fails when slots is less than 1", () => {
    const result = createLockerSchema.safeParse({
      ...validPayload,
      slots: 0,
    })
    expect(result.success).toBe(false)
  })

  it("fails when slots is negative", () => {
    const result = createLockerSchema.safeParse({
      ...validPayload,
      slots: -1,
    })
    expect(result.success).toBe(false)
  })
})
