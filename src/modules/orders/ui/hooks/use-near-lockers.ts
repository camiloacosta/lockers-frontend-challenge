"use client"

import { useEffect, useState } from "react"

import {
  getLockersNear,
  type LockerItemWithDistance,
} from "@/modules/lockers/server"

export function useNearLockers({ lat, lng }: { lat: number; lng: number }): {
  lockers: LockerItemWithDistance[]
  loading: boolean
} {
  const [lockers, setLockers] = useState<LockerItemWithDistance[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (lat === 0 && lng === 0) return

    let cancelled = false
    setLoading(true)
    getLockersNear(lat, lng)
      .then((data) => {
        if (!cancelled) setLockers(data)
      })
      .finally(() => {
        if (!cancelled) setLoading(false)
      })
    return () => {
      cancelled = true
    }
  }, [lat, lng])

  return { lockers, loading }
}
