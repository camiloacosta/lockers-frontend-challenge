import { notFound } from "next/navigation"

import { getLocker } from "@/modules/lockers/server"
import { AdminLockerDetailsScreen } from "@/modules/lockers/ui"

export default async function LockerPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const locker = await getLocker(id)

  if (!locker) return notFound()

  return <AdminLockerDetailsScreen locker={locker} />
}
