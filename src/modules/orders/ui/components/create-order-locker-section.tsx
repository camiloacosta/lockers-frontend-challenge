"use client"

import { Controller, useFormContext } from "react-hook-form"

import { Field, FieldError, FieldLegend, FieldSet } from "@/modules/shared/ui"
import { useNearLockers } from "../hooks/use-near-lockers"
import { CreateOrderFormValues } from "../screens/create-order-form"

export function CreateOrderLockerSection({
  lat,
  lng,
}: {
  lat: number
  lng: number
}) {
  const form = useFormContext<CreateOrderFormValues>()
  if (!form) {
    throw new Error(
      "CreateOrderLocationSection must be used within a FormProvider" +
        "Wrap your form content with <FormProvider {...form}> from 'react-hook-form'.",
    )
  }

  const { lockers, loading } = useNearLockers({ lat, lng })

  const hasValidLocation =
    typeof lat === "number" &&
    !Number.isNaN(lat) &&
    typeof lng === "number" &&
    !Number.isNaN(lng)

  if (!hasValidLocation) {
    return (
      <p className="text-sm text-muted-foreground">
        Complete your location above first.
      </p>
    )
  }

  if (loading) {
    return <p className="text-sm text-muted-foreground">Loading lockers…</p>
  }

  if (lockers.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">
        No lockers found near your location.
      </p>
    )
  }

  return (
    <FieldSet>
      <FieldLegend className="sr-only">Select a locker</FieldLegend>
      <Controller
        name="lockerId"
        control={form.control}
        render={({ field, fieldState }) => (
          <Field data-invalid={fieldState.invalid}>
            <ul className="space-y-2">
              {lockers.map((locker) => (
                <li key={locker.id}>
                  <label className="flex cursor-pointer items-start gap-3 rounded-md border px-3 py-2 text-sm has-checked:ring-2 has-checked:ring-primary">
                    <input
                      type="radio"
                      name={field.name}
                      value={locker.id}
                      checked={field.value === locker.id}
                      onChange={() => field.onChange(locker.id)}
                      onBlur={field.onBlur}
                      className="mt-1"
                    />
                    <div>
                      <p className="font-medium">{locker.name}</p>
                      <p className="text-muted-foreground text-xs">
                        {locker.address}
                      </p>
                      <p className="text-muted-foreground text-xs">
                        {locker.distanceKm.toFixed(1)} km away
                      </p>
                    </div>
                  </label>
                </li>
              ))}
            </ul>
            {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
          </Field>
        )}
      />
    </FieldSet>
  )
}
