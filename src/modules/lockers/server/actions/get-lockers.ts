"use server"

import { getAppContext } from "@/infra/get-app-context"

export interface LockerListItem {
  id: string
  name: string
  address: string
  coordinates: {
    latitude: number
    longitude: number
  }
  slots: number
}

export const getLockers = async (): Promise<LockerListItem[]> => {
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
