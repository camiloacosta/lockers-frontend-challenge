import { buildMockAppContext } from "@test-utils/app-context"
import { describe, expect, it, vi } from "vitest"

import { LockerId, type Locker } from "@/modules/lockers/domain"
import { getNextFreeSlot } from "@/modules/lockers/use-cases/get-next-free-slot"
import { Coordinates } from "@/modules/shared/value-objects"

const LOCKER_ID_UUID = "550e8400-e29b-41d4-a716-446655440002"

function createLocker(overrides: Partial<Locker> = {}): Locker {
  return {
    id: LockerId.create(LOCKER_ID_UUID),
    name: "Test Locker",
    address: "Calle 123",
    coordinates: Coordinates.create(4.1, -74.1),
    slots: 5,
    occupiedSlots: new Set(),
    ...overrides,
  }
}

describe("getNextFreeSlot", () => {
  it("throws when locker is not found", async () => {
    const lockerId = LockerId.create(LOCKER_ID_UUID)
    const ctx = buildMockAppContext({
      lockerRepository: {
        ...buildMockAppContext().lockerRepository,
        get: vi.fn().mockResolvedValue(null),
      },
    })

    await expect(getNextFreeSlot(ctx, lockerId)).rejects.toThrow(
      "Locker not found",
    )
    expect(ctx.lockerRepository.get).toHaveBeenCalledWith(lockerId)
  })

  it("returns slot 1 when no slots are occupied", async () => {
    const locker = createLocker({ occupiedSlots: new Set() })
    const lockerId = LockerId.create(LOCKER_ID_UUID)
    const ctx = buildMockAppContext({
      lockerRepository: {
        ...buildMockAppContext().lockerRepository,
        get: vi.fn().mockResolvedValue(locker),
      },
    })

    const result = await getNextFreeSlot(ctx, lockerId)

    expect(result).toBe(1)
    expect(ctx.lockerRepository.get).toHaveBeenCalledWith(lockerId)
  })

  it("returns first free slot when some slots are occupied", async () => {
    const locker = createLocker({
      slots: 5,
      occupiedSlots: new Set([1, 2]),
    })
    const lockerId = LockerId.create(LOCKER_ID_UUID)
    const ctx = buildMockAppContext({
      lockerRepository: {
        ...buildMockAppContext().lockerRepository,
        get: vi.fn().mockResolvedValue(locker),
      },
    })

    const result = await getNextFreeSlot(ctx, lockerId)

    expect(result).toBe(3)
  })

  it("returns slot 1 when only higher slots are occupied", async () => {
    const locker = createLocker({
      slots: 5,
      occupiedSlots: new Set([3, 4, 5]),
    })
    const lockerId = LockerId.create(LOCKER_ID_UUID)
    const ctx = buildMockAppContext({
      lockerRepository: {
        ...buildMockAppContext().lockerRepository,
        get: vi.fn().mockResolvedValue(locker),
      },
    })

    const result = await getNextFreeSlot(ctx, lockerId)

    expect(result).toBe(1)
  })

  it("returns null when all slots are occupied", async () => {
    const locker = createLocker({
      slots: 3,
      occupiedSlots: new Set([1, 2, 3]),
    })
    const lockerId = LockerId.create(LOCKER_ID_UUID)
    const ctx = buildMockAppContext({
      lockerRepository: {
        ...buildMockAppContext().lockerRepository,
        get: vi.fn().mockResolvedValue(locker),
      },
    })

    const result = await getNextFreeSlot(ctx, lockerId)

    expect(result).toBe(null)
  })

  it("returns null when locker has zero slots", async () => {
    const locker = createLocker({ slots: 0, occupiedSlots: new Set() })
    const lockerId = LockerId.create(LOCKER_ID_UUID)
    const ctx = buildMockAppContext({
      lockerRepository: {
        ...buildMockAppContext().lockerRepository,
        get: vi.fn().mockResolvedValue(locker),
      },
    })

    const result = await getNextFreeSlot(ctx, lockerId)

    expect(result).toBe(null)
  })
})
