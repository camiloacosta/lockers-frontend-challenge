import { z } from "zod"

const OrderIdSchema = z.uuid()

/**
 * Value object for order identifier.
 * Validates UUID format.
 */
export class OrderId {
  private constructor(public readonly value: string) {}

  /**
   * Creates a new OrderId value object.
   * @param value - UUID string
   * @throws Error if UUID is invalid
   * @returns OrderId value object
   */
  static create(value: string) {
    const result = OrderIdSchema.safeParse(value)
    if (!result.success) {
      throw new Error("Invalid order id")
    }

    return new OrderId(result.data)
  }
}
