import { NextResponse } from "next/server"

import { getAppContext } from "@/infra/get-app-context"
import { getSession } from "@/lib/session"
import { OrderId } from "@/modules/orders/domain"
import { getClientOrderDetail } from "@/modules/orders/use-cases/get-client-order-detail"
import { UserRole } from "@/modules/shared/types"

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const session = await getSession()
  if (!session || session.role !== UserRole.USER) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const { id } = await params
  try {
    const ctx = await getAppContext()
    const orderId = OrderId.create(id)
    const order = await getClientOrderDetail(ctx, {
      orderId,
      userId: session.userId,
    })

    if (!order) {
      return NextResponse.json({ error: "Not found" }, { status: 404 })
    }

    return NextResponse.json(order)
  } catch {
    return NextResponse.json({ error: "Not found" }, { status: 404 })
  }
}
