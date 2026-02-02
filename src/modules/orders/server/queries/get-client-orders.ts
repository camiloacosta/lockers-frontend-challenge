"use server"

import { getAppContext } from "@/infra/get-app-context"
import { getSession } from "@/lib/session"
import { OrderListItem } from "../../types"

export const getClientOrders = async (): Promise<OrderListItem[]> => {
  const session = await getSession()
  if (!session) return []

  const appContext = await getAppContext()
  return appContext.orderRepository.listByUserId(session.userId)
}
