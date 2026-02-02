import { redirect } from "next/navigation"
import { describe, expect, it, vi } from "vitest"

import { createSession } from "@/lib/session"
import { UserRole } from "@/modules/shared/types"
import { adminLogin, adminLoginSchema } from "../admin-login"

vi.mock("@/lib/session", () => ({
  createSession: vi.fn().mockResolvedValue(undefined),
}))

vi.mock("next/navigation", () => ({
  redirect: vi.fn((url: string) => {
    const err = new Error("NEXT_REDIRECT")
    ;(err as Error & { url: string }).url = url
    throw err
  }),
}))

describe("adminLoginSchema", () => {
  it("parses valid username", () => {
    const result = adminLoginSchema.safeParse({ username: "admin" })
    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data.username).toBe("admin")
    }
  })

  it("trims username", () => {
    const result = adminLoginSchema.safeParse({ username: "  admin  " })
    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data.username).toBe("admin")
    }
  })

  it("fails when username is missing", () => {
    const result = adminLoginSchema.safeParse({ username: undefined })
    expect(result.success).toBe(false)
  })

  it("fails when username is empty string", () => {
    const result = adminLoginSchema.safeParse({ username: "" })
    expect(result.success).toBe(false)
  })

  it("fails when username is only whitespace", () => {
    const result = adminLoginSchema.safeParse({ username: "   " })
    expect(result.success).toBe(false)
  })
})

describe("adminLogin", () => {
  it("returns actionError when username is invalid", async () => {
    const formData = new FormData()
    formData.set("username", "")

    const result = await adminLogin(null, formData)

    expect(result.ok).toBe(false)
    if (!result.ok) {
      expect(result.errors).toMatchObject({ username: "Username is required" })
    }
    expect(vi.mocked(createSession)).not.toHaveBeenCalled()
    expect(vi.mocked(redirect)).not.toHaveBeenCalled()
  })

  it("calls createSession with correct role and redirects on valid username", async () => {
    const formData = new FormData()
    formData.set("username", "admin")

    await expect(adminLogin(null, formData)).rejects.toThrow("NEXT_REDIRECT")

    expect(vi.mocked(createSession)).toHaveBeenCalledWith({
      userId: "admin",
      role: UserRole.ADMIN,
    })
    expect(vi.mocked(redirect)).toHaveBeenCalledWith("/admin")
  })
})
