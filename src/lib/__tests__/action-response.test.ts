import { describe, expect, it } from "vitest"

import { actionError, actionSuccess } from "../action-response"

describe("actionSuccess", () => {
  it("returns ok true and data", () => {
    const result = actionSuccess({ orderId: "123" })
    expect(result.ok).toBe(true)
    expect(result).toHaveProperty("data", { orderId: "123" })
    expect(result).not.toHaveProperty("errors")
  })
})

describe("actionError", () => {
  it("returns ok false and errors", () => {
    const result = actionError({ _form: "Something went wrong" })
    expect(result.ok).toBe(false)
    expect(result).toHaveProperty("errors", { _form: "Something went wrong" })
    expect(result).not.toHaveProperty("data")
  })
})
