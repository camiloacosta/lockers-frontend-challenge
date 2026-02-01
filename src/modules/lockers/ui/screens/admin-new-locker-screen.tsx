"use client"

import { startTransition, useActionState } from "react"
import { useRouter } from "next/navigation"
import { Loader2Icon } from "lucide-react"

import { Button, Dialog, DialogContent, DialogTitle } from "@/modules/shared/ui"
import { createLocker } from "../../server"
import { LockerForm, type LockerFormValues } from "../components/locker-form"

export function AdminNewLockerScreen() {
  const router = useRouter()

  const handleClose = () => {
    router.back()
  }

  const handleFormAction = async (prevState: unknown, formData: FormData) => {
    const result = await createLocker(prevState, formData)
    if (result.ok) {
      router.push("/admin/lockers")
    }
    return result
  }

  const [, formAction, isPending] = useActionState(handleFormAction, undefined)

  const handleSubmit = (data: LockerFormValues) => {
    const formData = new FormData()
    formData.set("name", data.name)
    formData.set("address", data.address)
    formData.set("latitude", String(data.coordinates.latitude))
    formData.set("longitude", String(data.coordinates.longitude))
    formData.set("slots", String(data.slots))
    startTransition(() => {
      formAction(formData)
    })
  }

  return (
    <Dialog open>
      <DialogContent
        className="min-w-md max-h-[90vh] overflow-hidden"
        onClose={handleClose}
        onEscapeKeyDown={handleClose}
      >
        <DialogTitle>New Locker</DialogTitle>
        <div className="mt-4">
          <LockerForm formId="new-locker-form" onSubmit={handleSubmit} />
          <div className="flex justify-end gap-2 mt-4">
            <Button
              disabled={isPending}
              type="button"
              variant="outline"
              size="sm"
              onClick={handleClose}
            >
              Cancel
            </Button>
            <Button
              form="new-locker-form"
              type="submit"
              size="sm"
              disabled={isPending}
            >
              {isPending && <Loader2Icon className="w-4 h-4 animate-spin" />}
              Save
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
