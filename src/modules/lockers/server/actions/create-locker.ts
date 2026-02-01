"use server"

import { revalidatePath } from "next/cache"
import z from "zod"

import { getAppContext } from "@/infra/get-app-context"
import { actionError, actionSuccess } from "@/lib/action-response"

const createLockerSchema = z.object({
  name: z.string().trim().min(1, "Name is required"),
  address: z.string().trim().min(1, "Address is required"),
  coordinates: z.object({
    latitude: z.coerce
      .number()
      .min(-90, "Latitude must be between -90 and 90")
      .max(90, "Latitude must be between -90 and 90"),
    longitude: z.coerce
      .number()
      .min(-180, "Longitude must be between -180 and 180")
      .max(180, "Longitude must be between -180 and 180"),
  }),
  slots: z.coerce.number().min(1, "Slots must be at least 1"),
})

export const createLocker = async (_: unknown, formData: FormData) => {
  const result = createLockerSchema.safeParse({
    name: formData.get("name"),
    address: formData.get("address"),
    coordinates: {
      latitude: formData.get("latitude"),
      longitude: formData.get("longitude"),
    },
    slots: formData.get("slots"),
  })

  if (!result.success) {
    // @todo improve errors handling from the schema
    return actionError({
      name: result.error.issues[0]?.message,
      address: result.error.issues[1]?.message,
      coordinates: result.error.issues[2]?.message,
      slots: result.error.issues[3]?.message,
    })
  }

  const appContext = await getAppContext()
  const locker = await appContext.lockerRepository.create(result.data)
  revalidatePath("/admin/lockers")
  return actionSuccess({ lockerId: locker.id.value })
}
