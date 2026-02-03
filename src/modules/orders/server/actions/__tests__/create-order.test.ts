import {
  createMockLockerRepository,
  createMockOrderRepository,
} from "@test-utils/app-context"
import { describe, expect, it, vi } from "vitest"

import { getSession } from "@/lib/session"
import { createOrderAction } from "../create-order"

vi.mock("@/lib/session", () => ({
  getSession: vi.fn(),
}))

vi.mock("@/infra/get-app-context", () => ({
  getAppContext: vi.fn(),
}))

vi.mock("next/cache", () => ({
  revalidatePath: vi.fn(),
}))

const validPayload = {
  address: "Calle 123",
  lat: 4.6,
  lng: -74.0,
  lockerId: "550e8400-e29b-41d4-a716-446655440000",
}

function formDataFrom(
  overrides: Partial<Record<keyof typeof validPayload, unknown>> = {},
) {
  const data = { ...validPayload, ...overrides }
  const formData = new FormData()
  formData.set("address", String(data.address))
  formData.set("lat", String(data.lat))
  formData.set("lng", String(data.lng))
  formData.set("lockerId", String(data.lockerId))
  return formData
}

describe("createOrderAction", () => {
  it("returns error when user is not logged in", async () => {
    vi.mocked(getSession).mockResolvedValue(null)

    const result = await createOrderAction(null, formDataFrom())

    expect(result.ok).toBe(false)
    if (!result.ok) {
      expect(result.errors._form).toBe(
        "You must be logged in to create an order",
      )
    }
  })

  it("returns success with valid payload when logged in", async () => {
    vi.mocked(getSession).mockResolvedValue({ userId: "user-1" } as never)
    const { getAppContext } = await import("@/infra/get-app-context")
    vi.mocked(getAppContext).mockResolvedValue({
      lockerRepository: {
        ...createMockLockerRepository(),
        get: vi.fn().mockResolvedValue({
          id: { value: "locker-123" },
          slots: 10,
          occupiedSlots: new Set(),
        }),
      },
      orderRepository: {
        ...createMockOrderRepository(),
        create: vi.fn().mockResolvedValue({ id: "order-123" }),
      },
    } as never)

    const result = await createOrderAction(null, formDataFrom())

    expect(result.ok).toBe(true)
    if (result.ok) {
      expect(result.data.orderId).toBe("order-123")
    }
  })

  it("returns error when locker has no more room", async () => {
    vi.mocked(getSession).mockResolvedValue({ userId: "user-1" } as never)
    const { getAppContext } = await import("@/infra/get-app-context")
    vi.mocked(getAppContext).mockResolvedValue({
      lockerRepository: {
        ...createMockLockerRepository(),
        get: vi.fn().mockResolvedValue({
          id: { value: validPayload.lockerId },
          slots: 5,
          occupiedSlots: new Set([1, 2, 3, 4, 5]),
        }),
      },
      orderRepository: createMockOrderRepository(),
    } as never)

    const result = await createOrderAction(null, formDataFrom())

    expect(result.ok).toBe(false)
    if (!result.ok) {
      expect(result.errors.lockerId).toBe(
        "Sorry, this locker is full. Please select another locker.",
      )
    }
  })

  it("returns validation error when address is missing", async () => {
    vi.mocked(getSession).mockResolvedValue({ userId: "user-1" } as never)
    const formData = formDataFrom({ address: "" })

    const result = await createOrderAction(null, formData)

    expect(result.ok).toBe(false)
    if (!result.ok) {
      expect(result.errors.address).toBe("Address is required")
    }
  })

  it("returns validation error when lat is out of range", async () => {
    vi.mocked(getSession).mockResolvedValue({ userId: "user-1" } as never)
    const formData = formDataFrom({ lat: 91 })

    const result = await createOrderAction(null, formData)

    expect(result.ok).toBe(false)
    if (!result.ok) {
      expect(result.errors.lat).toBeDefined()
    }
  })

  it("returns validation error when lng is out of range", async () => {
    vi.mocked(getSession).mockResolvedValue({ userId: "user-1" } as never)
    const formData = formDataFrom({ lng: -181 })

    const result = await createOrderAction(null, formData)

    expect(result.ok).toBe(false)
    if (!result.ok) {
      expect(result.errors.lng).toBeDefined()
    }
  })

  it("returns validation error when lockerId is not a UUID", async () => {
    vi.mocked(getSession).mockResolvedValue({ userId: "user-1" } as never)
    const formData = formDataFrom({ lockerId: "not-a-uuid" })

    const result = await createOrderAction(null, formData)

    expect(result.ok).toBe(false)
    if (!result.ok) {
      expect(result.errors.lockerId).toBeDefined()
    }
  })
})
