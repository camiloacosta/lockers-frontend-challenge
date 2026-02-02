"use server"

import { getAppContext } from "@/infra/get-app-context"
import { getSession } from "@/lib/session"
import { OrderId } from "../../domain"
import type { OrderDetailView } from "../../types"
import { getClientOrderDetail } from "../../use-cases/get-client-order-detail"

export const getClientOrder = async (
  id: string,
): Promise<OrderDetailView | null> => {
  const session = await getSession()
  if (!session) return null

  try {
    const ctx = await getAppContext()
    const orderId = OrderId.create(id)
    return getClientOrderDetail(ctx, { orderId, userId: session.userId })
  } catch {
    return null
  }
}
