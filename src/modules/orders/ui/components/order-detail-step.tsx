import type { LucideIcon } from "lucide-react"

import { cn } from "@/lib/utils"

interface OrderDetailStepCircleProps {
  icon: LucideIcon
  completed: boolean
  active: boolean
}

export function OrderDetailStepCircle({
  icon: Icon,
  completed,
  active,
}: OrderDetailStepCircleProps) {
  return (
    <div className="flex max-w-18 items-center justify-center">
      <div
        className={cn(
          "flex size-9 shrink-0 items-center justify-center rounded-full border-2 text-xs font-medium",
          {
            "border-0 bg-green-500": completed || active,
            "animate-[order-detail-step-pulse_1.25s_ease-in-out_infinite]":
              active && !completed,
          },
        )}
        aria-current={active ? "step" : undefined}
      >
        <Icon
          className={cn("size-4 shrink-0 text-muted-foreground", {
            "text-green-800": completed || active,
          })}
        />
      </div>
    </div>
  )
}

interface OrderDetailStepConnectorProps {
  completed: boolean
}

export function OrderDetailStepConnector({
  completed,
}: OrderDetailStepConnectorProps) {
  return (
    <div
      className={cn(
        "h-0.5 flex-1 min-w-4",
        completed ? "bg-green-500" : "bg-muted",
      )}
      aria-hidden
    />
  )
}
