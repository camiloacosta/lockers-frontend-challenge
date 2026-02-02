import { redirect } from "next/navigation"
import { NextRequest, NextResponse } from "next/server"

import { getSession, hasRole } from "./lib/session"
import { UserRole } from "./modules/shared/types"

export const config = {
  matcher: ["/admin/:path*", "/", "/orders/:path*"],
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const session = await getSession()
  const isAdmin = await hasRole(UserRole.ADMIN)

  if (isAdminRoute(pathname)) {
    if (session && !isAdmin) {
      return NextResponse.redirect(new URL("/", request.url))
    }
  }

  if (!isAdminRoute(pathname)) {
    if (session && isAdmin) {
      return NextResponse.redirect(new URL("/admin", request.url))
    }
  }

  return NextResponse.next()
}

function isAdminRoute(pathname: string) {
  return pathname.startsWith("/admin")
}
