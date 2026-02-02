import { OrderStatus } from "../domain"

export interface OrderListItem {
  id: string
  userId: string
  address: string
  lockerName: string
  lockerSlot: number
  status: OrderStatus
  createdAt: Date
}
