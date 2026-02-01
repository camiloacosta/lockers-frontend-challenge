"use client"

import { ColumnDef } from "@tanstack/react-table"

import { Button } from "@/modules/shared/ui"
import { OrderStatus } from "../../domain"
import { deliverOrderAction } from "../../server"
import { OrderListItem } from "../../types"

const statusLabels: Record<OrderStatus, string> = {
  [OrderStatus.IN_PROGRESS]: "In progress",
  [OrderStatus.DELIVERED]: "Delivered",
  [OrderStatus.COMPLETED]: "Completed",
}

export const columns: ColumnDef<OrderListItem>[] = [
  {
    accessorKey: "userId",
    header: "User ID",
    cell: ({ row }) => (
      <p className="text-sm font-medium">{row.original.userId}</p>
    ),
  },
  {
    accessorKey: "address",
    header: "Address",
    cell: ({ row }) => (
      <p className="text-sm text-gray-700">{row.original.address}</p>
    ),
  },
  {
    id: "locker",
    header: "Locker",
    cell: ({ row }) => (
      <p className="text-sm">
        {row.original.lockerName} – Slot {row.original.lockerSlot}
      </p>
    ),
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => (
      <p className="text-sm">{statusLabels[row.original.status]}</p>
    ),
  },
  {
    id: "actions",
    header: "Actions",
    cell: ({ row }) => {
      const order = row.original
      if (order.status !== OrderStatus.IN_PROGRESS) {
        return null
      }

      return (
        <form
          action={async (formData) => {
            await deliverOrderAction(undefined, formData)
          }}
        >
          <input type="hidden" name="orderId" value={order.id} />
          <Button type="submit" size="xs" variant="outline">
            Mark as delivered
          </Button>
        </form>
      )
    },
  },
]
