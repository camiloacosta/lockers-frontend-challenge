import { redirect } from "next/navigation"
import { describe, expect, it, vi } from "vitest"

import { createSession } from "@/lib/session"
import { UserRole } from "@/modules/shared/types"
import { clientLogin, clientLoginSchema } from "../client-login"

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

describe("clientLoginSchema", () => {
  it("parses valid username", () => {
    const result = clientLoginSchema.safeParse({ username: "client" })
    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data.username).toBe("client")
    }
  })

  it("trims username", () => {
    const result = clientLoginSchema.safeParse({ username: "  client  " })
    expect(result.success).toBe(true)
    if (result.success) {
      expect(result.data.username).toBe("client")
    }
  })

  it("fails when username is missing", () => {
    const result = clientLoginSchema.safeParse({ username: undefined })
    expect(result.success).toBe(false)
  })

  it("fails when username is empty string", () => {
    const result = clientLoginSchema.safeParse({ username: "" })
    expect(result.success).toBe(false)
  })

  it("fails when username is only whitespace", () => {
    const result = clientLoginSchema.safeParse({ username: "   " })
    expect(result.success).toBe(false)
  })
})

describe("clientLogin", () => {
  it("returns actionError when username is invalid", async () => {
    const formData = new FormData()
    formData.set("username", "")

    const result = await clientLogin(null, formData)

    expect(result.ok).toBe(false)
    if (!result.ok) {
      expect(result.errors).toMatchObject({ username: "Username is required" })
    }
    expect(vi.mocked(createSession)).not.toHaveBeenCalled()
    expect(vi.mocked(redirect)).not.toHaveBeenCalled()
  })

  it("calls createSession with correct role and redirects on valid username", async () => {
    const formData = new FormData()
    formData.set("username", "client")

    await expect(clientLogin(null, formData)).rejects.toThrow("NEXT_REDIRECT")

    expect(vi.mocked(createSession)).toHaveBeenCalledWith({
      userId: "client",
      role: UserRole.USER,
    })
    expect(vi.mocked(redirect)).toHaveBeenCalledWith("/orders")
  })
})
