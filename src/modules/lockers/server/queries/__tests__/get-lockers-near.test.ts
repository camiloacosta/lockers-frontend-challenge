import { describe, expect, it, vi } from "vitest"

import { Locker, LockerId } from "@/modules/lockers/domain"
import { getFreeLockers } from "@/modules/lockers/use-cases/get-free-lockers"
import { getLockersNear } from "../get-lockers-near"

vi.mock("@/modules/lockers/use-cases/get-free-lockers", () => ({
  getFreeLockers: vi.fn(),
}))

function createLocker({
  ...overrides
}: Partial<Locker> & { id: LockerId }): Locker {
  return {
    name: "Locker",
    address: "Address",
    coordinates: { latitude: 4, longitude: -74 },
    slots: 5,
    occupiedSlots: new Set(),
    ...overrides,
  }
}

describe("getLockersNear", () => {
  it("enriches each locker with distanceKm and sorts ascending by distance", async () => {
    // User at (4, -74). Locker A same point (0 km), B at (5, -74) ~111 km, C at (6, -74) ~222 km.
    // Return lockers in reverse order so we assert sort.
    const lockerA = createLocker({
      id: LockerId.create("550e8400-e29b-41d4-a716-446655440001"),
      name: "Near",
      coordinates: { latitude: 4, longitude: -74 },
    })
    const lockerB = createLocker({
      id: LockerId.create("550e8400-e29b-41d4-a716-446655440002"),
      name: "Mid",
      coordinates: { latitude: 5, longitude: -74 },
    })
    const lockerC = createLocker({
      id: LockerId.create("550e8400-e29b-41d4-a716-446655440003"),
      name: "Far",
      coordinates: { latitude: 6, longitude: -74 },
    })
    vi.mocked(getFreeLockers).mockResolvedValue([lockerC, lockerA, lockerB])

    const result = await getLockersNear(4, -74)

    expect(result).toHaveLength(3)
    expect(result[0].id).toBe(lockerA.id.value)
    expect(result[0].distanceKm).toBe(0)
    expect(result[1].id).toBe(lockerB.id.value)
    expect(result[1].distanceKm).toBeCloseTo(111, -1) // within 5 km
    expect(result[2].id).toBe(lockerC.id.value)
    expect(result[2].distanceKm).toBeCloseTo(222, -2) // within 50 km
  })

  it("returns empty array when getLockers returns empty", async () => {
    vi.mocked(getFreeLockers).mockResolvedValue([])

    const result = await getLockersNear(4, -74)

    expect(result).toEqual([])
  })

  it("preserves locker fields and adds distanceKm", async () => {
    const locker = createLocker({
      id: LockerId.create("550e8400-e29b-41d4-a716-446655440001"),
      name: "Test Locker",
      address: "Calle 123",
      coordinates: { latitude: 4.1, longitude: -74.1 },
      slots: 10,
    })
    vi.mocked(getFreeLockers).mockResolvedValue([locker])

    const result = await getLockersNear(4.1, -74.1)

    expect(result).toHaveLength(1)
    expect(result[0]).toMatchObject({
      id: locker.id.value,
      name: "Test Locker",
      address: "Calle 123",
      coordinates: { latitude: 4.1, longitude: -74.1 },
      slots: 10,
    })
    expect(result[0].distanceKm).toBe(0)
  })
})
