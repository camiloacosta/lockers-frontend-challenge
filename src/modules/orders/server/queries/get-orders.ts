"use server"

import { getAppContext } from "@/infra/get-app-context"
import { OrderListItem } from "../../types"

export const getOrders = async (): Promise<OrderListItem[]> => {
  const appContext = await getAppContext()
  return appContext.orderRepository.list()
}
