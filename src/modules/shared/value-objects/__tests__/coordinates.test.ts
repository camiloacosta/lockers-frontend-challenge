import { describe, expect, it } from "vitest"

import { Coordinates } from "../coordinates"

describe("Coordinates", () => {
  describe("create", () => {
    it("returns Coordinates instance with correct latitude and longitude for valid range", () => {
      const coords = Coordinates.create(4.6, -74.0)
      expect(coords).toBeInstanceOf(Coordinates)
      expect(coords.latitude).toBe(4.6)
      expect(coords.longitude).toBe(-74.0)
    })

    it("accepts boundary values: lat 90, lng 180", () => {
      const coords = Coordinates.create(90, 180)
      expect(coords.latitude).toBe(90)
      expect(coords.longitude).toBe(180)
    })

    it("accepts boundary values: lat -90, lng -180", () => {
      const coords = Coordinates.create(-90, -180)
      expect(coords.latitude).toBe(-90)
      expect(coords.longitude).toBe(-180)
    })

    it("throws Invalid coordinates when latitude is greater than 90", () => {
      expect(() => Coordinates.create(91, 0)).toThrow("Invalid coordinates")
    })

    it("throws Invalid coordinates when latitude is less than -90", () => {
      expect(() => Coordinates.create(-91, 0)).toThrow("Invalid coordinates")
    })

    it("throws Invalid coordinates when longitude is greater than 180", () => {
      expect(() => Coordinates.create(0, 181)).toThrow("Invalid coordinates")
    })

    it("throws Invalid coordinates when longitude is less than -180", () => {
      expect(() => Coordinates.create(0, -181)).toThrow("Invalid coordinates")
    })
  })
})
