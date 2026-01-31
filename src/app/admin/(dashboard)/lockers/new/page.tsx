"use client"

import { useRouter } from "next/navigation"

import { LockerForm } from "@/modules/lockers/ui/components/locker-form"
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/shared/ui/components/dialog"

export default function NewLockerPage() {
  const router = useRouter()

  const handleClose = () => {
    router.back()
  }

  return (
    <Dialog open>
      <DialogContent
        className="min-w-md max-h-[90vh] overflow-hidden"
        onClose={handleClose}
        onEscapeKeyDown={handleClose}
      >
        <DialogTitle className="sr-only">New Locker</DialogTitle>
        <LockerForm onCancel={handleClose} />
      </DialogContent>
    </Dialog>
  )
}
