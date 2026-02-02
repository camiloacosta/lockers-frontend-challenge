import { AccessCode, Order, OrderId, OrderStatus } from "../domain"
import { OrderListItem } from "../types"

export interface CreateOrderInput {
  userId: string
  address: string
  lat: number
  lng: number
  lockerId: string
  lockerSlot: number
}

export interface OrderRepository {
  list(): Promise<OrderListItem[]>
  listByUserId(userId: string): Promise<OrderListItem[]>
  create(input: CreateOrderInput): Promise<Order>
  find(id: OrderId): Promise<Order | null>
  updateStatus(id: OrderId, status: OrderStatus): Promise<void>
  setAccessCode(id: OrderId, accessCode: AccessCode): Promise<void>
}
