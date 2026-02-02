import Link from "next/link"
import { PlusIcon } from "lucide-react"

import { ClientOrderListScreen } from "@/modules/orders/ui"
import { Button } from "@/modules/shared/ui"

export default function OrdersPage() {
  return (
    <div className="container mx-auto max-w-xl px-4 py-6">
      <div className="flex justify-between items-start gap-4 mb-6">
        <div>
          <h1 className="text-xl font-bold">My orders</h1>
          <p className="text-sm text-muted-foreground">
            View your orders and delivery details
          </p>
        </div>
        <Button size="xs" asChild>
          <Link href="/orders/new" prefetch={false}>
            <PlusIcon className="size-4" />
            Create new order
          </Link>
        </Button>
      </div>

      <ClientOrderListScreen />
    </div>
  )
}
