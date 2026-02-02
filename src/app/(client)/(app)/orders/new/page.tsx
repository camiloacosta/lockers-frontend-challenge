import { CreateOrderForm } from "@/modules/orders/ui"

export default function NewOrderPage() {
  return (
    <div className="container mx-auto max-w-xl px-4 py-6">
      <h1 className="text-xl font-bold mb-2">Create new order</h1>
      <p className="text-sm text-muted-foreground mb-6">
        Enter your location, then choose a locker for delivery.
      </p>

      <CreateOrderForm />
    </div>
  )
}
