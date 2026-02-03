"use client"

import Link from "next/link"
import { ColumnDef } from "@tanstack/react-table"

import { LockerItem } from "../../types"

export const columns: ColumnDef<LockerItem>[] = [
  {
    accessorKey: "address",
    header: "Address",
    cell: ({ row }) => {
      const { latitude, longitude } = row.original.coordinates

      const latString = latitude.toFixed(6)
      const lngString = longitude.toFixed(6)

      return (
        <Link
          href={`/admin/lockers/${row.original.id}`}
          className="flex flex-col"
        >
          <p className="text-sm font-bold">{row.original.name}</p>
          <p className="text-sm text-gray-500">{row.original.address}</p>
          <p className="text-xs text-gray-500">
            ({latString},&nbsp;{lngString})
          </p>
        </Link>
      )
    },
  },
]
