/**
 * @vitest-environment happy-dom
 */

import { act, renderHook, waitFor } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"

import { getLockersNear } from "@/modules/lockers/server"
import { useNearLockers } from "../use-near-lockers"

vi.mock("@/modules/lockers/server", () => ({
  getLockersNear: vi.fn(),
}))

const mockLockers = [
  {
    id: "550e8400-e29b-41d4-a716-446655440000",
    name: "Locker A",
    address: "Calle 1",
    coordinates: { latitude: 4.6, longitude: -74.0 },
    slots: 10,
    distanceKm: 0.5,
  },
]

describe("useNearLockers", () => {
  it("does not call getLockersNear when lat and lng are 0", async () => {
    const { result } = renderHook(() => useNearLockers({ lat: 0, lng: 0 }))

    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })

    expect(getLockersNear).not.toHaveBeenCalled()
    expect(result.current.lockers).toEqual([])
  })

  it("calls getLockersNear with lat and lng and returns lockers when resolved", async () => {
    vi.mocked(getLockersNear).mockResolvedValue(mockLockers)

    const { result } = renderHook(() =>
      useNearLockers({ lat: 4.6, lng: -74.0 }),
    )

    expect(getLockersNear).toHaveBeenCalledWith(4.6, -74.0)

    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })

    expect(result.current.lockers).toEqual(mockLockers)
  })

  it("exposes refetch that calls getLockersNear again and updates lockers", async () => {
    const updatedLockers = [{ ...mockLockers[0], name: "Locker B" }]
    vi.mocked(getLockersNear)
      .mockResolvedValueOnce(mockLockers)
      .mockResolvedValue(updatedLockers)

    const { result } = renderHook(() =>
      useNearLockers({ lat: 4.6, lng: -74.0 }),
    )

    await waitFor(() => {
      expect(result.current.loading).toBe(false)
      expect(result.current.lockers).toEqual(mockLockers)
    })

    await act(async () => {
      await result.current.refetch()
    })

    await waitFor(() => {
      expect(result.current.lockers[0].name).toBe("Locker B")
    })

    // Initial effect + refetch; may be more under React Strict Mode
    expect(getLockersNear).toHaveBeenCalledWith(4.6, -74.0)
    expect(getLockersNear.mock.calls.length).toBeGreaterThanOrEqual(2)
  })

  it("returns empty lockers when getLockersNear resolves to empty array", async () => {
    vi.mocked(getLockersNear).mockResolvedValue([])

    const { result } = renderHook(() =>
      useNearLockers({ lat: 4.6, lng: -74.0 }),
    )

    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })

    expect(result.current.lockers).toEqual([])
  })
})
