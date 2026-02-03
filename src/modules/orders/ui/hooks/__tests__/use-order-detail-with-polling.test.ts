/**
 * @vitest-environment happy-dom
 */

import { act, renderHook } from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { OrderStatus } from "../../../domain"
import type { OrderDetailView } from "../../../types"
import { useOrderDetailWithPolling } from "../use-order-detail-with-polling"

function createOrderDetail(
  overrides: Partial<OrderDetailView> = {},
): OrderDetailView {
  return {
    id: "550e8400-e29b-41d4-a716-446655440000",
    address: "Calle 123",
    lockerName: "Locker A",
    lockerSlot: 1,
    status: OrderStatus.IN_PROGRESS,
    createdAt: new Date("2025-02-02T12:00:00Z"),
    accessCode: null,
    ...overrides,
  }
}

describe("useOrderDetailWithPolling", () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  it("returns initial order and does not call fetch when status is not IN_PROGRESS", () => {
    const initialOrder = createOrderDetail({ status: OrderStatus.DELIVERED })
    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValue(
        new Response(JSON.stringify(initialOrder), { status: 200 }),
      )

    const { result } = renderHook(() =>
      useOrderDetailWithPolling(initialOrder.id, initialOrder, {
        intervalMs: 5_000,
      }),
    )

    expect(result.current).toEqual(initialOrder)
    expect(fetchSpy).not.toHaveBeenCalled()

    act(() => {
      vi.advanceTimersByTime(10_000)
    })

    expect(fetchSpy).not.toHaveBeenCalled()
  })

  it("polls the API at interval when status is IN_PROGRESS and updates state when response status changes", async () => {
    const initialOrder = createOrderDetail({ status: OrderStatus.IN_PROGRESS })
    const deliveredOrderJson = {
      ...createOrderDetail({
        status: OrderStatus.DELIVERED,
        accessCode: "1234",
      }),
      createdAt: "2025-02-02T12:00:00.000Z",
    }
    const fetchSpy = vi
      .spyOn(globalThis, "fetch")
      .mockResolvedValueOnce(
        new Response(JSON.stringify(deliveredOrderJson), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        }),
      )
      .mockImplementation(() =>
        Promise.resolve(
          new Response(JSON.stringify(deliveredOrderJson), {
            status: 200,
            headers: { "Content-Type": "application/json" },
          }),
        ),
      )

    const { result } = renderHook(() =>
      useOrderDetailWithPolling(initialOrder.id, initialOrder, {
        intervalMs: 5_000,
      }),
    )

    expect(result.current.status).toBe(OrderStatus.IN_PROGRESS)

    // First tick: interval fires, fetch is called and promise resolves
    await act(async () => {
      await vi.advanceTimersByTimeAsync(5_000)
    })
    // Flush React state updates from setOrder
    await act(async () => {})

    expect(fetchSpy).toHaveBeenCalledWith(
      `/api/orders/${initialOrder.id}`,
      expect.objectContaining({ credentials: "include" }),
    )
    expect(result.current.status).toBe(OrderStatus.DELIVERED)
    expect(result.current.accessCode).toBe("1234")

    const fetchCountAfterFirstPoll = fetchSpy.mock.calls.length

    // Advance again: no new fetch because status is no longer IN_PROGRESS (effect cleanup ran)
    await act(async () => {
      await vi.advanceTimersByTimeAsync(5_000)
    })

    expect(fetchSpy.mock.calls.length).toBe(fetchCountAfterFirstPoll)
  })

  it("parses createdAt from API response string to Date", async () => {
    const initialOrder = createOrderDetail({ status: OrderStatus.IN_PROGRESS })
    const apiOrder = {
      ...createOrderDetail({ status: OrderStatus.COMPLETED }),
      createdAt: "2025-02-03T14:30:00.000Z",
    }
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(JSON.stringify(apiOrder), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
    )

    const { result } = renderHook(() =>
      useOrderDetailWithPolling(initialOrder.id, initialOrder, {
        intervalMs: 5_000,
      }),
    )

    await act(async () => {
      await vi.advanceTimersByTimeAsync(5_000)
    })
    await act(async () => {})

    expect(result.current.status).toBe(OrderStatus.COMPLETED)
    expect(result.current.createdAt).toEqual(
      new Date("2025-02-03T14:30:00.000Z"),
    )
  })

  it("stops polling after unmount", async () => {
    const initialOrder = createOrderDetail({ status: OrderStatus.IN_PROGRESS })
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response(JSON.stringify(initialOrder), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
    )

    const { unmount } = renderHook(() =>
      useOrderDetailWithPolling(initialOrder.id, initialOrder, {
        intervalMs: 5_000,
      }),
    )

    await act(async () => {
      await vi.advanceTimersByTimeAsync(5_000)
    })

    expect(fetchSpy).toHaveBeenCalled()
    const callCountBeforeUnmount = fetchSpy.mock.calls.length
    unmount()

    await act(async () => {
      await vi.advanceTimersByTimeAsync(10_000)
    })

    // No new fetch calls after unmount (interval was cleared)
    expect(fetchSpy.mock.calls.length).toBe(callCountBeforeUnmount)
  })
})
