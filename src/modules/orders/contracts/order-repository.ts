import { AccessCode, Order, OrderId, OrderStatus } from "../domain"
import { OrderListItem } from "../types"

export interface OrderRepository {
  list(): Promise<OrderListItem[]>
  listByUserId(userId: string): Promise<OrderListItem[]>
  find(id: OrderId): Promise<Order | null>
  updateStatus(id: OrderId, status: OrderStatus): Promise<void>
  setAccessCode(id: OrderId, accessCode: AccessCode): Promise<void>
}
