import { Order, OrderId } from "../domain"

export interface OrderRepository {
  list(): Promise<Order[]>
  find(id: OrderId): Promise<Order | null>
}
