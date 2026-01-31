import { z } from "zod"

const LockerIdSchema = z.uuid()

/**
 * Value object for locker identifier.
 * Validates UUID format.
 */
export class LockerId {
  private constructor(public readonly value: string) {}

  /**
   * Creates a new LockerId value object.
   * @param value - UUID string
   * @throws Error if UUID is invalid
   * @returns LockerId value object
   */
  static create(value: string) {
    const result = LockerIdSchema.safeParse(value)
    if (!result.success) {
      throw new Error("Invalid locker id")
    }

    return new LockerId(result.data)
  }
}
