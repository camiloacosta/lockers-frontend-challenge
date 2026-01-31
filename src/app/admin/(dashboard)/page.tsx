import { redirect } from "next/navigation"

import { hasRole } from "@/lib/session"
import { UserRole } from "@/modules/shared/types"

export default async function AdminPage() {
  const isAdmin = await hasRole(UserRole.ADMIN)
  if (!isAdmin) redirect("/admin/login")

  return redirect("/admin/lockers")
}
