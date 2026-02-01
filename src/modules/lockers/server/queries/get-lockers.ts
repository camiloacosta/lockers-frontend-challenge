"use server"

import { getAppContext } from "@/infra/get-app-context"
import { LockerItem } from "../../types"

export const getLockers = async (): Promise<LockerItem[]> => {
  const appContext = await getAppContext()
  const lockers = await appContext.lockerRepository.list()

  return lockers.map((locker) => ({
    id: locker.id.value,
    name: locker.name,
    address: locker.address,
    coordinates: {
      latitude: locker.coordinates.latitude,
      longitude: locker.coordinates.longitude,
    },
    slots: locker.slots,
  }))
}
