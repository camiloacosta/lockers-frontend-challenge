"use client"

import { useEffect, useRef, useState } from "react"

import { OrderStatus } from "../../domain"
import type { OrderDetailView } from "../../types"

const DEFAULT_INTERVAL_MS = 5_000

function parseOrderDetail(
  data: OrderDetailView & { createdAt: string },
): OrderDetailView {
  return {
    ...data,
    createdAt: new Date(data.createdAt),
  }
}

export function useOrderDetailWithPolling(
  orderId: string,
  initialOrder: OrderDetailView,
  options?: { intervalMs?: number },
): OrderDetailView {
  const [order, setOrder] = useState<OrderDetailView>(initialOrder)
  const { intervalMs = DEFAULT_INTERVAL_MS } = options ?? {}
  const mountedRef = useRef(true)

  useEffect(() => {
    setOrder(initialOrder)
  }, [initialOrder])

  useEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
    }
  }, [])

  useEffect(() => {
    if (order.status !== OrderStatus.IN_PROGRESS) return

    const intervalId = setInterval(async () => {
      try {
        const res = await fetch(`/api/orders/${orderId}`, {
          credentials: "include",
        })

        if (!res.ok || !mountedRef.current) return

        const data = await res.json()
        const next = parseOrderDetail(data)
        setOrder(next)
      } catch {
        // ignore; keep previous order
      }
    }, intervalMs)

    return () => clearInterval(intervalId)
  }, [orderId, order.status, intervalMs])

  return order
}
