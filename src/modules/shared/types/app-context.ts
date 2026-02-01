import { LockerRepository } from "@/modules/lockers/contracts"
import { OrderRepository } from "@/modules/orders/contracts"

export interface AppContext {
  lockerRepository: LockerRepository
  orderRepository: OrderRepository
}
