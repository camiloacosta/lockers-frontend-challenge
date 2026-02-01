import { OrderListTable } from "@/modules/orders/ui"

export default function OrdersLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      {children}
      <div className="container mx-auto">
        <div className="flex justify-between">
          <div>
            <h1 className="text-2xl font-bold">Orders</h1>
            <p className="text-sm text-gray-500">View and manage orders</p>
          </div>
        </div>

        <div className="py-10">
          <OrderListTable />
        </div>
      </div>
    </>
  )
}
