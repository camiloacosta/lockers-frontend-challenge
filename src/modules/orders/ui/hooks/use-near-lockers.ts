"use client"

import { useCallback, useEffect, useState } from "react"

import {
  getLockersNear,
  type LockerItemWithDistance,
} from "@/modules/lockers/server"

export function useNearLockers({ lat, lng }: { lat: number; lng: number }): {
  lockers: LockerItemWithDistance[]
  loading: boolean
  refetch: () => void
} {
  const [lockers, setLockers] = useState<LockerItemWithDistance[]>([])
  const [loading, setLoading] = useState(false)

  // @todo find a way to implement a cancellation token
  const fetchLockers = useCallback(() => {
    if (lat === 0 && lng === 0) return []
    setLoading(true)

    return getLockersNear(lat, lng)
      .then((data) => {
        return data
      })
      .finally(() => {
        setLoading(false)
      })
  }, [lat, lng])

  const refetch = useCallback(async () => {
    const data = await fetchLockers()
    setLockers(data)
  }, [fetchLockers])

  useEffect(() => {
    let cancelled = false

    const asyncFetch = async () => {
      try {
        const data = await fetchLockers()
        if (!cancelled) setLockers(data)
      } finally {
        if (cancelled) setLoading(true)
      }
    }

    asyncFetch()

    return () => {
      cancelled = true
    }
  }, [fetchLockers])

  return { lockers, loading, refetch }
}
