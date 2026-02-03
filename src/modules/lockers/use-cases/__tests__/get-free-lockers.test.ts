import { buildMockAppContext } from "@test-utils/app-context"
import { describe, expect, it, vi } from "vitest"

import { LockerId, type Locker } from "@/modules/lockers/domain"
import { Coordinates } from "@/modules/shared/value-objects"
import { getFreeLockers } from "../get-free-lockers"

const LOCKER_ID_1 = "550e8400-e29b-41d4-a716-446655440001"
const LOCKER_ID_2 = "550e8400-e29b-41d4-a716-446655440002"
const LOCKER_ID_3 = "550e8400-e29b-41d4-a716-446655440003"

function createLocker(
  overrides: Partial<Locker> & { slots?: number; occupiedSlots?: Set<number> },
): Locker {
  return {
    id: LockerId.create(LOCKER_ID_1),
    name: "Test Locker",
    address: "Calle 123",
    coordinates: Coordinates.create(4.1, -74.1),
    slots: 5,
    occupiedSlots: new Set(),
    ...overrides,
  }
}

describe("getFreeLockers", () => {
  it("returns only lockers that have at least one free slot", async () => {
    const lockerWithFreeSlots = createLocker({
      id: LockerId.create(LOCKER_ID_1),
      name: "Locker A",
      slots: 5,
      occupiedSlots: new Set([1, 2]),
    })
    const fullLocker = createLocker({
      id: LockerId.create(LOCKER_ID_2),
      name: "Locker B",
      slots: 3,
      occupiedSlots: new Set([1, 2, 3]),
    })
    const emptyLocker = createLocker({
      id: LockerId.create(LOCKER_ID_3),
      name: "Locker C",
      slots: 2,
      occupiedSlots: new Set(),
    })

    const ctx = buildMockAppContext({
      lockerRepository: {
        ...buildMockAppContext().lockerRepository,
        list: vi
          .fn()
          .mockResolvedValue([lockerWithFreeSlots, fullLocker, emptyLocker]),
      },
    })

    const result = await getFreeLockers(ctx)

    expect(ctx.lockerRepository.list).toHaveBeenCalledTimes(1)
    expect(result).toHaveLength(2)
    expect(result).toContain(lockerWithFreeSlots)
    expect(result).toContain(emptyLocker)
    expect(result).not.toContain(fullLocker)
  })

  it("returns empty array when all lockers are full", async () => {
    const fullLocker1 = createLocker({
      id: LockerId.create(LOCKER_ID_1),
      slots: 2,
      occupiedSlots: new Set([1, 2]),
    })
    const fullLocker2 = createLocker({
      id: LockerId.create(LOCKER_ID_2),
      slots: 1,
      occupiedSlots: new Set([1]),
    })

    const ctx = buildMockAppContext({
      lockerRepository: {
        ...buildMockAppContext().lockerRepository,
        list: vi.fn().mockResolvedValue([fullLocker1, fullLocker2]),
      },
    })

    const result = await getFreeLockers(ctx)

    expect(result).toHaveLength(0)
  })

  it("returns all lockers when none have occupied slots", async () => {
    const locker1 = createLocker({
      id: LockerId.create(LOCKER_ID_1),
      name: "Locker A",
      occupiedSlots: new Set(),
    })
    const locker2 = createLocker({
      id: LockerId.create(LOCKER_ID_2),
      name: "Locker B",
      occupiedSlots: new Set(),
    })

    const ctx = buildMockAppContext({
      lockerRepository: {
        ...buildMockAppContext().lockerRepository,
        list: vi.fn().mockResolvedValue([locker1, locker2]),
      },
    })

    const result = await getFreeLockers(ctx)

    expect(result).toHaveLength(2)
    expect(result).toEqual([locker1, locker2])
  })

  it("returns empty array when list is empty", async () => {
    const ctx = buildMockAppContext({
      lockerRepository: {
        ...buildMockAppContext().lockerRepository,
        list: vi.fn().mockResolvedValue([]),
      },
    })

    const result = await getFreeLockers(ctx)

    expect(result).toHaveLength(0)
    expect(result).toEqual([])
  })
})
