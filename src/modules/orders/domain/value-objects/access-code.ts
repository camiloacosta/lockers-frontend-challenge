import { z } from "zod"

import { randomCodeNumber } from "@/lib/random"

const AccessCodeSchema = z.string().regex(/^[0-9]{6}$/)

/**
 * Value object for access code.
 * Validates the access code format.
 */
export class AccessCode {
  private constructor(public readonly value: string) {}

  /**
   * Creates a new AccessCode value object.
   * @param value - Access code string
   * @throws Error if access code is invalid
   * @returns AccessCode value object
   */
  static create(value: string) {
    const result = AccessCodeSchema.safeParse(value)
    if (!result.success) {
      throw new Error("Invalid access code")
    }

    return new AccessCode(result.data)
  }

  /**
   * Generates a random access code.
   * @returns {AccessCode} Generated access code
   */
  static generate() {
    const code = randomCodeNumber(6)

    return AccessCode.create(code)
  }
}
