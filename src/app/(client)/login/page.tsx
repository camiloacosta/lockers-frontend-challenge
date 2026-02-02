import { redirect } from "next/navigation"

import { getSession } from "@/lib/session"
import { clientLogin } from "@/modules/auth/server"
import { ClientLoginForm } from "@/modules/shared/ui"

export default async function LoginPage() {
  const session = await getSession()
  if (session) return redirect("/orders")

  return (
    <>
      <div className="flex min-h-screen items-center justify-center">
        <ClientLoginForm action={clientLogin} />
      </div>
    </>
  )
}
