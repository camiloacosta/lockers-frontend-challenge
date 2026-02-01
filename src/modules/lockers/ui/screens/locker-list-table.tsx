import { DataTable } from "@/modules/shared/ui/components"
import { getLockers } from "../../server"
import { columns } from "./locker-list-columns"

export async function LockerListTable() {
  const lockers = await getLockers()
  return <DataTable columns={columns} data={lockers} />
}
