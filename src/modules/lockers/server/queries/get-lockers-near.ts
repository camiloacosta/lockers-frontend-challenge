"use server"

import { distanceKm } from "@/lib/geo"
import type { LockerItem } from "../../types"
import { getLockers } from "./get-lockers"

export interface LockerItemWithDistance extends LockerItem {
  distanceKm: number
}

export async function getLockersNear(
  lat: number,
  lng: number,
): Promise<LockerItemWithDistance[]> {
  const lockers = await getLockers()

  const withDistance: LockerItemWithDistance[] = lockers.map((locker) => ({
    ...locker,
    distanceKm: distanceKm(
      lat,
      lng,
      locker.coordinates.latitude,
      locker.coordinates.longitude,
    ),
  }))

  withDistance.sort((a, b) => a.distanceKm - b.distanceKm)
  return withDistance
}
