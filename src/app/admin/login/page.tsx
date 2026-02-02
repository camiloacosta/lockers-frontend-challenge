"use server"

import { redirect } from "next/navigation"

import { getSession } from "@/lib/session"
import { adminLogin } from "@/modules/auth/server/actions/admin-login"
import { AdminLoginForm } from "@/modules/shared/ui"

export default async function AdminLoginPage() {
  const session = await getSession()
  if (session) return redirect("/admin")

  return (
    <div className="flex min-h-screen items-center justify-center">
      <AdminLoginForm action={adminLogin} />
    </div>
  )
}
