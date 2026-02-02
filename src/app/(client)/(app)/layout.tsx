import { redirect } from "next/navigation"

import { hasRole } from "@/lib/session"
import { UserRole } from "@/modules/shared/types"

export default async function ClientLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const isUser = await hasRole(UserRole.USER)
  if (!isUser) redirect("/login")

  return children
}
