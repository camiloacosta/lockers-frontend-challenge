"use client"

import { startTransition, useActionState, useState } from "react"
import { useRouter } from "next/navigation"
import { REGEXP_ONLY_DIGITS } from "input-otp"
import {
  BracesIcon,
  BugIcon,
  CodeIcon,
  InfoIcon,
  KeyRoundIcon,
  Loader2Icon,
  UnlockIcon,
} from "lucide-react"

import { ActionResponse } from "@/lib/action-response"
import {
  Button,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/modules/shared/ui"
import { completeOrderAction } from "../../server"

const UNLOCK_DISCLAIMER =
  "This flow is for testing only. In the real scenario, you would go to the physical locker, use the slot number and access code shown in the order details, and enter the code on the locker's keypad or screen to open the slot and collect your order."

interface UnlockOrderDialogProps {
  orderId: string
  accessCode: string
  onSuccess?: () => void
}

export function UnlockOrderDialog({
  orderId,
  accessCode,
}: UnlockOrderDialogProps) {
  const router = useRouter()
  const [, unlock, isUnlockPending] = useActionState(completeOrderAction, null)

  const [otpValue, setOtpValue] = useState(accessCode)

  const handleOpenChange = (newOpen: boolean) => {
    if (newOpen) {
      setOtpValue(accessCode)
    }
  }

  const handleUnlock = async () => {
    if (otpValue.length !== 6) return

    const formData = new FormData()
    formData.set("orderId", orderId)
    formData.set("accessCode", accessCode)

    startTransition(async () => {
      await unlock(formData)
    })

    router.refresh()
  }

  return (
    <Dialog onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button type="button" className="w-full">
          <KeyRoundIcon className="size-4" />
          Get access code
        </Button>
      </DialogTrigger>
      <DialogContent onOpenAutoFocus={(e) => e.preventDefault()}>
        <DialogHeader>
          <DialogTitle>Get access code</DialogTitle>
          <DialogDescription>
            Enter the access code to unlock your order.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 py-2">
          <div className="space-y-2">
            <p className="text-sm font-medium">Access code</p>
            <InputOTP
              readOnly
              maxLength={6}
              pattern={REGEXP_ONLY_DIGITS}
              value={otpValue}
              onChange={setOtpValue}
            >
              <InputOTPGroup className="text-gray-600 *:data-[slot=input-otp-slot]:h-12 *:data-[slot=input-otp-slot]:w-11 *:data-[slot=input-otp-slot]:text-lg">
                <InputOTPSlot index={0} />
                <InputOTPSlot index={1} />
                <InputOTPSlot index={2} />
                <InputOTPSlot index={3} />
                <InputOTPSlot index={4} />
                <InputOTPSlot index={5} />
              </InputOTPGroup>
            </InputOTP>
          </div>

          <Collapsible>
            <CollapsibleTrigger asChild>
              <Button type="button" variant="outline" className="w-full">
                <BracesIcon className="size-4" />
                Developer options
              </Button>
            </CollapsibleTrigger>
            <CollapsibleContent className="space-y-4 mt-4">
              <p className="text-sm text-muted-foreground">
                {UNLOCK_DISCLAIMER}
              </p>
              <Button
                type="button"
                className="w-full"
                onClick={handleUnlock}
                disabled={isUnlockPending || otpValue.length !== 6}
              >
                {isUnlockPending ? (
                  <Loader2Icon className="size-4 animate-spin" />
                ) : (
                  <UnlockIcon className="size-4" />
                )}
                Unlock
              </Button>
            </CollapsibleContent>
          </Collapsible>
        </div>
      </DialogContent>
    </Dialog>
  )
}
