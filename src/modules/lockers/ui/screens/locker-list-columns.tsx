"use client"

import Link from "next/link"
import { ColumnDef } from "@tanstack/react-table"

import { LockerListItem } from "@/modules/lockers/server/actions/get-lockers"

export const columns: ColumnDef<LockerListItem>[] = [
  {
    accessorKey: "address",
    header: "Address",
    cell: ({ row }) => {
      return (
        <Link
          href={`/admin/lockers/${row.original.id}`}
          className="flex flex-col"
        >
          <p className="text-sm font-bold">{row.original.name}</p>
          <p className="text-xm text-gray-500">{row.original.address}</p>
        </Link>
      )
    },
  },
]
