import { describe, expect, it } from "vitest"

import { toRad } from "../math"

describe("toRad", () => {
  it("returns 0 for 0 degrees", () => {
    expect(toRad(0)).toBe(0)
  })

  it("returns Math.PI for 180 degrees", () => {
    expect(toRad(180)).toBe(Math.PI)
  })

  it("returns 2 * Math.PI for 360 degrees", () => {
    expect(toRad(360)).toBe(2 * Math.PI)
  })

  it("returns Math.PI / 2 for 90 degrees", () => {
    expect(toRad(90)).toBe(Math.PI / 2)
  })
})
