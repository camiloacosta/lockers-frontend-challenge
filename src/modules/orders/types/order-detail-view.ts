import { OrderStatus } from "../domain"

export interface OrderDetailView {
  id: string
  address: string
  lockerName: string
  lockerSlot: number
  status: OrderStatus
  createdAt: Date
  accessCode: string | null
}
