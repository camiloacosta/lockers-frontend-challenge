import { Coordinates } from "@/modules/shared/value-objects"
import { LockerId } from "@/modules/lockers/domain"

export interface Locker {
  id: LockerId
  name: string
  address: string
  coordinates: Coordinates
  slots: number
}
