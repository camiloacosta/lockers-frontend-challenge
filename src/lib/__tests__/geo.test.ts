import { describe, expect, it } from "vitest"

import { distanceKm } from "../geo"

describe("distanceKm", () => {
  it("returns 0 when both points are the same", () => {
    expect(distanceKm(0, 0, 0, 0)).toBe(0)
    expect(distanceKm(4.6, -74.0, 4.6, -74.0)).toBe(0)
  })

  it("returns approximately 111 km for 1 degree latitude at equator", () => {
    // 1 degree latitude ≈ 111 km (Earth circumference / 360)
    const km = distanceKm(0, 0, 1, 0)
    expect(km).toBeCloseTo(111, -1) // within 5 km
  })

  it("returns approximately 111 km for 1 degree longitude at equator", () => {
    const km = distanceKm(0, 0, 0, 1)
    expect(km).toBeCloseTo(111, -1) // within 5 km
  })

  it("returns symmetric distance regardless of point order", () => {
    const a = distanceKm(4.6, -74.0, 6.2, -75.6)
    const b = distanceKm(6.2, -75.6, 4.6, -74.0)
    expect(a).toBe(b)
  })

  it("returns approximately 240 km for Bogotá to Medellín", () => {
    // Bogotá ~4.6°N -74°W, Medellín ~6.2°N -75.6°W (~240 km)
    const km = distanceKm(4.6, -74.0, 6.2, -75.6)
    expect(km).toBeCloseTo(240, -2) // within 50 km
  })

  it("handles negative coordinates (southern/western hemisphere)", () => {
    const km = distanceKm(-33.9, 18.4, -33.9, 18.4)
    expect(km).toBe(0)
  })
})
