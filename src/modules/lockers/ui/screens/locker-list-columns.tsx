"use client"

import { ColumnDef } from "@tanstack/react-table"

import { LockerListItem } from "@/modules/lockers/server/actions/get-lockers"

export const columns: ColumnDef<LockerListItem>[] = [
  {
    accessorKey: "name",
    header: "Name",
  },
  {
    accessorKey: "address",
    header: "Address",
  },
]
