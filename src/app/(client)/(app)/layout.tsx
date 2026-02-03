import { redirect } from "next/navigation"

import { hasRole } from "@/lib/session"
import { UserRole } from "@/modules/shared/types"
import { ClientAppHeader } from "@/modules/shared/ui"

export default async function ClientLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const isUser = await hasRole(UserRole.USER)
  if (!isUser) redirect("/login")

  return (
    <div className="flex min-h-screen flex-col">
      <ClientAppHeader />
      <main className="flex-1">{children}</main>
    </div>
  )
}
