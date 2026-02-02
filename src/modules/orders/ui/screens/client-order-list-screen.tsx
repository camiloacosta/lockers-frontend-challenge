import Link from "next/link"
import dayjs from "dayjs"
import relativeTime from "dayjs/plugin/relativeTime"

import { cn } from "@/lib/utils"
import { OrderStatus } from "../../domain"
import { getClientOrders } from "../../server"

dayjs.extend(relativeTime)

const statusLabels: Record<OrderStatus, string> = {
  [OrderStatus.IN_PROGRESS]: "In progress",
  [OrderStatus.DELIVERED]: "Delivered",
  [OrderStatus.COMPLETED]: "Completed",
}

const statusColors: Record<OrderStatus, string> = {
  [OrderStatus.IN_PROGRESS]: "bg-yellow-200 text-yellow-800",
  [OrderStatus.DELIVERED]: "bg-blue-200 text-blue-800",
  [OrderStatus.COMPLETED]: "bg-green-200 text-green-800",
}

function formatCreatedAt(date: Date): string {
  return dayjs(date).fromNow()
}

export async function ClientOrderListScreen() {
  const orders = await getClientOrders()

  if (orders.length === 0) {
    return (
      <p className="text-sm text-muted-foreground py-4">
        You have no orders yet.
      </p>
    )
  }

  return (
    <ul className="space-y-3">
      {orders.map((order) => (
        <li key={order.id} className="rounded-md border px-3 py-2 text-sm flex">
          <Link
            className="flex justify-between items-start flex-1"
            href={`/orders/${order.id}`}
          >
            <div className="flex flex-col">
              <p className="font-medium">{order.address}</p>
              <p className="text-muted-foreground text-xs mt-0.5">
                {formatCreatedAt(order.createdAt)}
              </p>
            </div>
            <span
              className={cn(
                "inline-block mt-1.5 text-xs font-medium rounded-sm bg-muted px-2 py-0.5",
                statusColors[order.status],
              )}
              aria-label={`Status: ${statusLabels[order.status]}`}
            >
              {statusLabels[order.status]}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
