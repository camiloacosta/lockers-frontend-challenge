import { describe, expect, it, vi } from "vitest"

import { createLocker } from "../create-locker"

vi.mock("@/infra/get-app-context", () => ({
  getAppContext: vi.fn(),
}))

vi.mock("next/cache", () => ({
  revalidatePath: vi.fn(),
}))

const validPayload = {
  name: "Test Locker",
  address: "Calle 123",
  latitude: 4.6,
  longitude: -74.0,
  slots: 5,
}

function formDataFrom(
  overrides: Partial<Record<keyof typeof validPayload, unknown>> = {},
) {
  const data = { ...validPayload, ...overrides }
  const formData = new FormData()
  formData.set("name", String(data.name))
  formData.set("address", String(data.address))
  formData.set("latitude", String(data.latitude))
  formData.set("longitude", String(data.longitude))
  formData.set("slots", String(data.slots))
  return formData
}

describe("createLocker", () => {
  it("returns success with valid payload", async () => {
    const { getAppContext } = await import("@/infra/get-app-context")
    vi.mocked(getAppContext).mockResolvedValue({
      lockerRepository: {
        create: vi.fn().mockResolvedValue({ id: { value: "locker-123" } }),
      },
    } as never)

    const result = await createLocker(null, formDataFrom())

    expect(result.ok).toBe(true)
    if (result.ok) {
      expect(result.data.lockerId).toBe("locker-123")
    }
  })

  it("returns validation error when name is missing", async () => {
    const formData = formDataFrom({ name: "" })

    const result = await createLocker(null, formData)

    expect(result.ok).toBe(false)
    if (!result.ok) {
      expect(result.errors.name).toBe("Name is required")
    }
  })

  it("returns validation error when address is missing", async () => {
    const formData = formDataFrom({ address: "" })

    const result = await createLocker(null, formData)

    expect(result.ok).toBe(false)
    if (!result.ok) {
      expect(result.errors.address).toBe("Address is required")
    }
  })

  it("returns validation error when latitude is out of range", async () => {
    const formData = formDataFrom({ latitude: 91 })

    const result = await createLocker(null, formData)

    expect(result.ok).toBe(false)
    if (!result.ok) {
      expect(result.errors["coordinates.latitude"]).toBeDefined()
    }
  })

  it("returns validation error when slots is less than 1", async () => {
    const formData = formDataFrom({ slots: 0 })

    const result = await createLocker(null, formData)

    expect(result.ok).toBe(false)
    if (!result.ok) {
      expect(result.errors.slots).toBeDefined()
    }
  })
})
