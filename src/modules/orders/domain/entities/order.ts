import { LockerId } from "@/modules/lockers/domain"
import { Coordinates } from "@/modules/shared/value-objects"
import { AccessCode } from "../value-objects/access-code"

export enum OrderStatus {
  // The order is being processed
  IN_PROGRESS = "IN_PROGRESS",

  // The order has been delivered to the locker
  DELIVERED = "DELIVERED",

  // The order has been completed and the locker is free
  COMPLETED = "COMPLETED",
}

export interface Order {
  id: string
  userId: string
  status: OrderStatus
  address: string
  coordinates: Coordinates
  lockerId: LockerId
  lockerSlot: number
  accessCode: AccessCode | null
  createdAt: Date
}
