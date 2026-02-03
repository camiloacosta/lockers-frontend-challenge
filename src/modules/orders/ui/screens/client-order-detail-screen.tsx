"use client"

import { Fragment, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import dayjs from "dayjs"
import {
  ArrowLeftIcon,
  BikeIcon,
  CheckCircleIcon,
  ChevronUpIcon,
  LucideIcon,
  PackageSearchIcon,
} from "lucide-react"

import {
  Button,
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/modules/shared/ui"
import { OrderStatus } from "../../domain"
import type { OrderDetailView } from "../../types"
import {
  OrderDetailStepCircle,
  OrderDetailStepConnector,
} from "../components/order-detail-step"
import { useOrderDetailWithPolling } from "../hooks/use-order-detail-with-polling"
import { UnlockOrderDialog } from "./unlock-order-dialog"

const steps: {
  status: OrderStatus
  icon: LucideIcon
  title: string
  message: string
}[] = [
  {
    status: OrderStatus.IN_PROGRESS,
    icon: BikeIcon,
    title: "In progress",
    message: "Your order is being prepared",
  },
  {
    status: OrderStatus.DELIVERED,
    icon: PackageSearchIcon,
    title: "Delivered to locker",
    message: "You can pick up your order at the locker",
  },
  {
    status: OrderStatus.COMPLETED,
    icon: CheckCircleIcon,
    title: "Completed",
    message: "Your order has been completed",
  },
]

function getStepIndex(status: OrderStatus): number {
  return steps.findIndex((s) => s.status === status)
}

interface ClientOrderDetailScreenProps {
  order: OrderDetailView
}

export function ClientOrderDetailScreen({
  order: initialOrder,
}: ClientOrderDetailScreenProps) {
  const router = useRouter()
  const [sheetOpen, setSheetOpen] = useState(false)
  const order = useOrderDetailWithPolling(initialOrder.id, initialOrder)
  const currentStep = getStepIndex(order.status)
  const { title, message } = steps[currentStep]
  const canUnlock =
    order.status === OrderStatus.DELIVERED &&
    order.accessCode != null &&
    order.accessCode !== ""

  return (
    <div className="flex flex-col min-h-[calc(100vh-(--spacing(12)))] gap-4">
      <header className="flex items-center gap-4 shrink-0 pb-4">
        <Button variant="ghost" size="icon" asChild aria-label="Back to orders">
          <Link href="/orders">
            <ArrowLeftIcon className="size-5" />
          </Link>
        </Button>

        <div className="flex flex-col gap-0">
          <p className="text-lg font-semibold">{title}</p>
          <p className="text-sm text-muted-foreground">{message}</p>
        </div>
      </header>

      <div className="flex items-center justify-center gap-0">
        {steps.map((step, index) => (
          <Fragment key={step.status}>
            <OrderDetailStepCircle
              icon={step.icon}
              completed={index <= currentStep - 1}
              active={index === currentStep}
            />
            {index < steps.length - 1 && (
              <OrderDetailStepConnector completed={index <= currentStep - 1} />
            )}
          </Fragment>
        ))}
      </div>

      <div
        className="flex-1 min-h-[200px] rounded-md border border-dashed border-muted-foreground/25 bg-muted/30"
        aria-label="Map"
      />

      <div className="sticky bottom-0 left-0 right-0 flex flex-col gap-2 pt-4 bg-background">
        {canUnlock && (
          <UnlockOrderDialog
            orderId={order.id}
            accessCode={order.accessCode ?? ""}
            onSuccess={() => router.refresh()}
          />
        )}
        <button
          type="button"
          onClick={() => setSheetOpen(true)}
          className="flex w-full items-center justify-between rounded-md border px-4 py-3 text-left text-sm font-medium hover:bg-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span>Order details</span>
          <ChevronUpIcon className="size-5 text-muted-foreground" />
        </button>
      </div>

      <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
        <SheetContent
          side="bottom"
          className="max-h-[85vh] overflow-y-auto pb-6"
        >
          <SheetHeader>
            <SheetTitle>Order details</SheetTitle>
          </SheetHeader>
          <div className="space-y-4 p-4">
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                Address
              </p>
              <p className="text-base">{order.address}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                Locker
              </p>
              <p className="text-base">
                {order.lockerName} – Slot {order.lockerSlot}
              </p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                Created
              </p>
              <p className="text-base">
                {dayjs(order.createdAt).format("MMM D, YYYY [at] h:mm A")}
              </p>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  )
}
