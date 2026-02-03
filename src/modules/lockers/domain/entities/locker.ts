import { LockerId } from "@/modules/lockers/domain"
import { Coordinates } from "@/modules/shared/value-objects"

export interface Locker {
  id: LockerId
  name: string
  address: string
  coordinates: Coordinates
  slots: number
  occupiedSlots: Set<number>
}
