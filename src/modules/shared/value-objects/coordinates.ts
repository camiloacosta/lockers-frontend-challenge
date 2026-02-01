import { z } from "zod"

const CoordinatesSchema = z.object({
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
})

/**
 * Value object for geographic point.
 * Validates latitude (-90..90) and longitude (-180..180) values.
 */
export class Coordinates {
  private constructor(
    public readonly latitude: number,
    public readonly longitude: number,
  ) {}

  /**
   * Creates a new Coordinates value object.
   * @param latitude - Latitude in degrees (-90..90)
   * @param longitude - Longitude in degrees (-180..180)
   * @throws Error if coordinates are invalid
   * @returns Coordinates value object
   */
  static create(latitude: number, longitude: number) {
    const result = CoordinatesSchema.safeParse({ latitude, longitude })
    if (!result.success) {
      throw new Error("Invalid coordinates")
    }

    return new Coordinates(latitude, longitude)
  }
}
