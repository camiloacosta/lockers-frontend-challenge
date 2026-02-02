import { describe, expect, it } from "vitest"
import { z } from "zod"

import { normalizeZodErrors } from "../zod-errors"

describe("normalizeZodErrors", () => {
  it("returns field path as key and first message as value for single field error", () => {
    const schema = z.object({
      name: z.string().min(1, "Name is required"),
    })
    const result = schema.safeParse({ name: "" })
    expect(result.success).toBe(false)
    if (!result.success) {
      const errors = normalizeZodErrors(result.error)
      expect(errors).toEqual({ name: "Name is required" })
    }
  })

  it("uses _form when path is empty", () => {
    const schema = z.string().min(1, "Required")
    const result = schema.safeParse("")
    expect(result.success).toBe(false)
    if (!result.success) {
      const errors = normalizeZodErrors(result.error)
      expect(errors).toEqual({ _form: "Required" })
    }
  })

  it("joins nested path with dot", () => {
    const schema = z.object({
      coordinates: z.object({
        latitude: z.number().min(-90, "Latitude too small"),
      }),
    })
    const result = schema.safeParse({ coordinates: { latitude: -100 } })
    expect(result.success).toBe(false)
    if (!result.success) {
      const errors = normalizeZodErrors(result.error)
      expect(errors).toHaveProperty("coordinates.latitude", "Latitude too small")
    }
  })

  it("keeps only first message per path when multiple issues exist for same path", () => {
    const schema = z.object({
      age: z
        .number()
        .min(0, "Too small")
        .max(120, "Too large"),
    })
    const result = schema.safeParse({ age: -1 })
    expect(result.success).toBe(false)
    if (!result.success) {
      const errors = normalizeZodErrors(result.error)
      expect(Object.keys(errors)).toContain("age")
      expect(errors.age).toBe("Too small")
    }
  })

  it("returns multiple keys for multiple fields with errors", () => {
    const schema = z.object({
      name: z.string().min(1, "Name is required"),
      email: z.string().email("Invalid email"),
    })
    const result = schema.safeParse({ name: "", email: "not-an-email" })
    expect(result.success).toBe(false)
    if (!result.success) {
      const errors = normalizeZodErrors(result.error)
      expect(errors).toMatchObject({
        name: "Name is required",
        email: "Invalid email",
      })
      expect(Object.keys(errors).sort()).toEqual(["email", "name"])
    }
  })
})
