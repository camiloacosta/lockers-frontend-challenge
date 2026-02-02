import { redirect } from "next/navigation"

import { getClientOrder } from "@/modules/orders/server"
import { ClientOrderDetailScreen } from "@/modules/orders/ui"

export default async function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const order = await getClientOrder(id)
  if (!order) redirect("/orders")
  return (
    <div className="container mx-auto max-w-xl px-4 py-6">
      <ClientOrderDetailScreen order={order} />
    </div>
  )
}
