"use client"

import { useRouter } from "next/navigation"
import { zodResolver } from "@hookform/resolvers/zod"
import { FormProvider, useForm, type Resolver } from "react-hook-form"
import { z } from "zod"

import { Button, Separator } from "@/modules/shared/ui"
import { createOrderAction } from "../../server"
import { CreateOrderLocationSection } from "../components/create-order-location-section"
import { CreateOrderLockerSection } from "../components/create-order-locker-section"
import { useNearLockers } from "../hooks/use-near-lockers"

export const createOrderFormSchema = z.object({
  address: z.string().trim().min(1, "Address is required"),
  lat: z.coerce
    .number()
    .min(-90, "Latitude must be between -90 and 90")
    .max(90, "Latitude must be between -90 and 90"),
  lng: z.coerce
    .number()
    .min(-180, "Longitude must be between -180 and 180")
    .max(180, "Longitude must be between -180 and 180"),
  lockerId: z.uuid("Invalid locker").min(1, "Please select a locker"),
})

export type CreateOrderFormValues = z.infer<typeof createOrderFormSchema>

export function CreateOrderForm() {
  const router = useRouter()

  const form = useForm<CreateOrderFormValues>({
    resolver: zodResolver(
      createOrderFormSchema,
    ) as Resolver<CreateOrderFormValues>,
    defaultValues: {
      address: "",
      lat: 0,
      lng: 0,
      lockerId: "",
    },
  })

  const lat = form.watch("lat")
  const lng = form.watch("lng")

  const hasValidLocation =
    typeof lat === "number" &&
    !Number.isNaN(lat) &&
    typeof lng === "number" &&
    !Number.isNaN(lng)

  const {
    lockers,
    loading: loadingNearLockers,
    refetch: refetchNearLockers,
  } = useNearLockers({ lat, lng })

  const onSubmit = form.handleSubmit(async (data) => {
    const formData = new FormData()
    formData.set("address", data.address)
    formData.set("lat", String(data.lat))
    formData.set("lng", String(data.lng))
    formData.set("lockerId", data.lockerId)

    const result = await createOrderAction(null, formData)

    if (result.ok) {
      router.push(`/orders/${result.data.orderId}`)
      return
    }

    Object.entries(result.errors).forEach(([key, message]) => {
      if (key === "_form") {
        form.setError("root", { message })
      } else {
        form.setError(key as keyof CreateOrderFormValues, { message })
      }
    })

    refetchNearLockers()
  })

  return (
    <FormProvider {...form}>
      <form onSubmit={onSubmit} className="space-y-4">
        {form.formState.errors.root && (
          <p className="text-sm text-destructive" role="alert">
            {form.formState.errors.root.message}
          </p>
        )}

        <section className="space-y-2">
          <h2 className="text-lg font-semibold">Your location</h2>
          <p className="text-sm text-muted-foreground">
            Enter your delivery address and coordinates, or use your current
            location.
          </p>
          <div className="pt-2">
            <CreateOrderLocationSection />
          </div>
        </section>

        <Separator />
        <section className="space-y-2">
          <h2 className="text-lg font-semibold">Choose a locker</h2>
          <p className="text-sm text-muted-foreground">
            Select a locker near you for delivery. Lockers are ordered by
            distance.
          </p>
          <div className="pt-2">
            {!hasValidLocation && (
              <p className="text-sm text-muted-foreground">
                Complete your location above first.
              </p>
            )}

            {loadingNearLockers && (
              <p className="text-sm text-muted-foreground">Loading lockers…</p>
            )}

            {lockers.length > 0 && (
              <CreateOrderLockerSection lockers={lockers} />
            )}
          </div>
        </section>

        <div className="flex justify-end gap-2">
          <Button
            size="sm"
            type="button"
            variant="outline"
            disabled={form.formState.isSubmitting}
            onClick={() => router.push("/orders")}
          >
            Cancel
          </Button>
          <Button
            size="sm"
            type="submit"
            disabled={form.formState.isSubmitting}
          >
            {form.formState.isSubmitting ? "Creating…" : "Create order"}
          </Button>
        </div>
      </form>
    </FormProvider>
  )
}
