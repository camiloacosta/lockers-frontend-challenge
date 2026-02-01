"use client"

import { useActionState } from "react"
import { useRouter } from "next/navigation"
import { Loader2Icon } from "lucide-react"

import { createLocker } from "@/modules/lockers/server"
import { LockerForm } from "@/modules/lockers/ui"
import { Button, Dialog, DialogContent, DialogTitle } from "@/modules/shared/ui"

export default function NewLockerPage() {
  const router = useRouter()

  const handleClose = () => {
    router.back()
  }

  const handleSubmit = async (prevState: unknown, formData: FormData) => {
    const result = await createLocker(prevState, formData)
    if (result.ok) {
      router.push("/admin/lockers")
    }
  }

  const [, formAction, isPending] = useActionState(handleSubmit, undefined)

  return (
    <Dialog open>
      <DialogContent
        className="min-w-md max-h-[90vh] overflow-hidden"
        onClose={handleClose}
        onEscapeKeyDown={handleClose}
      >
        <DialogTitle>New Locker</DialogTitle>
        <form className="mt-4" action={formAction}>
          <LockerForm />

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
            <Button type="submit" size="sm" disabled={isPending}>
              {isPending && <Loader2Icon className="w-4 h-4 animate-spin" />}
              Save
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
