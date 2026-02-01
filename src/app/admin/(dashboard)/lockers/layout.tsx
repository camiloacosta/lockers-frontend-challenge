import Link from "next/link"
import { PlusIcon } from "lucide-react"

import { LockerListTable } from "@/modules/lockers/ui"
import { Button } from "@/modules/shared/ui"

export default function LockersLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      {children}
      <div className="container mx-auto">
        <div className="flex justify-between">
          <div>
            <h1 className="text-2xl font-bold">Lockers</h1>
            <p className="text-sm text-gray-500">Manage your lockers here</p>
          </div>
          <Button size="sm" asChild>
            <Link href="/admin/lockers/new" prefetch={false}>
              <PlusIcon className="size-4" />
              Add Locker
            </Link>
          </Button>
        </div>

        <div className="md:max-w-3xl mx-auto py-10">
          <LockerListTable />
        </div>
      </div>
    </>
  )
}
