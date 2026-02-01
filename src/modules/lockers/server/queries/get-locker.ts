"use server"

import { getAppContext } from "@/infra/get-app-context"
import { LockerId } from "../../domain"
import { LockerItem } from "../../types"

export const getLocker = async (id: string): Promise<LockerItem | null> => {
  const appContext = await getAppContext()
  const locker = await appContext.lockerRepository.get(LockerId.create(id))

  if (!locker) return null

  return {
    id: locker.id.value,
    name: locker.name,
    address: locker.address,
    coordinates: {
      latitude: locker.coordinates.latitude,
      longitude: locker.coordinates.longitude,
    },
    slots: locker.slots,
  }
}
