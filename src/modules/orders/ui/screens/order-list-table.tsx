import { DataTable } from "@/modules/shared/ui/components"
import { getOrders } from "../../server"
import { columns } from "./order-list-columns"

export async function OrderListTable() {
  const orders = await getOrders()
  return <DataTable columns={columns} data={orders} />
}
