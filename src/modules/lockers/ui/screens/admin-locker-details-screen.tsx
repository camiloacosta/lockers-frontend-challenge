"use client"

import { useRouter } from "next/navigation"

import { Dialog, DialogContent, DialogTitle } from "@/modules/shared/ui"
import { LockerItem } from "../../types"
import { LockerForm } from "../components/locker-form"

export function AdminLockerDetailsScreen({ locker }: { locker: LockerItem }) {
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
        <DialogTitle>Locker: {locker.name}</DialogTitle>
        <div className="mt-4">
          <LockerForm
            defaultValues={{
              name: locker.name,
              address: locker.address,
              coordinates: locker.coordinates,
              slots: locker.slots,
            }}
            onSubmit={() => {}}
            disabled
          />
        </div>
      </DialogContent>
    </Dialog>
  )
}
