"use client"

import { ClientLoginForm } from "@/modules/shared/ui"

export default function LoginPage() {
  return (
    <>
      <div className="flex min-h-screen items-center justify-center">
        <ClientLoginForm action={async () => {}} />
      </div>
    </>
  )
}
