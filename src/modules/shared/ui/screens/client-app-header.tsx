"use client"

import Link from "next/link"
import { LogOut } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "../components"
import { RappiIcon } from "../icons"

export function ClientAppHeader({ className }: { className?: string }) {
  return (
    <header
      className={cn(
        "flex h-client-app-header shrink-0 items-center justify-between border-b bg-background px-4",
        className,
      )}
    >
      <Link
        href="/orders"
        className="flex items-center gap-2 text-foreground no-underline hover:opacity-90"
        aria-label="Rappi Lockers – Home"
      >
        <RappiIcon className="size-8" />
        <span className="font-semibold">Lockers</span>
      </Link>
      <Button variant="ghost" size="sm" asChild aria-label="Sign out">
        <Link href="/logout" prefetch={false}>
          <LogOut className="size-4" />
          Sign out
        </Link>
      </Button>
    </header>
  )
}
