import { PackageIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { LoginForm, LoginFormProps } from "../components"

export function AdminLoginForm({
  className,
  action,
  props,
}: {
  className?: string
  action: (initialState: unknown, formData: FormData) => Promise<unknown>
  props?: LoginFormProps
}) {
  return (
    <div className={cn("w-full max-w-sm space-y-8", className)}>
      <header className="flex flex-col items-center gap-3 text-center">
        <div className="flex size-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <PackageIcon className="size-6" aria-hidden />
        </div>
        <h1 className="text-xl font-semibold tracking-tight">Rappi Lockers</h1>
        <p className="text-sm text-muted-foreground">Sign in to your account</p>
      </header>

      <LoginForm action={action} {...props} />
    </div>
  )
}
