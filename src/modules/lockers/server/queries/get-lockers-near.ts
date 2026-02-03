"use server"

import { getAppContext } from "@/infra/get-app-context"
import { distanceKm } from "@/lib/geo"
import type { LockerItem } from "../../types"
import { getFreeLockers } from "../../use-cases/get-free-lockers"

export interface LockerItemWithDistance extends LockerItem {
  distanceKm: number
}

export async function getLockersNear(
  lat: number,
  lng: number,
): Promise<LockerItemWithDistance[]> {
  const appContext = await getAppContext()
  const lockers = await getFreeLockers(appContext)

  const withDistance: LockerItemWithDistance[] = lockers.map((locker) => ({
    id: locker.id.value,
    name: locker.name,
    address: locker.address,
    coordinates: {
      latitude: locker.coordinates.latitude,
      longitude: locker.coordinates.longitude,
    },
    distanceKm: distanceKm(
      lat,
      lng,
      locker.coordinates.latitude,
      locker.coordinates.longitude,
    ),
    slots: locker.slots,
  }))

  withDistance.sort((a, b) => a.distanceKm - b.distanceKm)
  return withDistance
}
