"use client"

import { useRouter } from "next/navigation"

import { createLocker } from "@/modules/lockers/server"
import { LockerForm } from "@/modules/lockers/ui"
import { Dialog, DialogContent, DialogTitle } from "@/modules/shared/ui"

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

  return (
    <Dialog open>
      <DialogContent
        className="min-w-md max-h-[90vh] overflow-hidden"
        onClose={handleClose}
        onEscapeKeyDown={handleClose}
      >
        <DialogTitle className="sr-only">New Locker</DialogTitle>
        <LockerForm onCancel={handleClose} onSubmit={handleSubmit} />
      </DialogContent>
    </Dialog>
  )
}
