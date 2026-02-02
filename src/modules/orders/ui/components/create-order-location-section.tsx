"use client"

import { Controller, useFormContext } from "react-hook-form"

import { getCurrentPosition } from "@/lib/get-current-location"
import {
  Button,
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSet,
  Input,
} from "@/modules/shared/ui"
import { CreateOrderFormValues } from "../screens/create-order-form"

export function CreateOrderLocationSection() {
  const form = useFormContext<CreateOrderFormValues>()

  if (!form) {
    throw new Error(
      "CreateOrderLocationSection must be used within a FormProvider" +
        "Wrap your form content with <FormProvider {...form}> from 'react-hook-form'.",
    )
  }

  const handleUseMyLocation = async () => {
    try {
      const { lat, lng } = await getCurrentPosition()
      form.setValue("lat", lat)
      form.setValue("lng", lng)

      if (!form.getValues("address")) {
        form.setValue("address", "Current location", { shouldValidate: true })
      }
    } catch (e) {
      console.error("Could not get your location", e)
      form.setError("root", {
        message: "Could not get your location",
      })
    }
  }

  return (
    <FieldGroup>
      <FieldSet>
        <div className="grid grid-cols-2 gap-4">
          <Controller
            name="lat"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="create-order-lat">Latitude</FieldLabel>
                <Input
                  {...field}
                  id="create-order-lat"
                  type="number"
                  step="any"
                  aria-invalid={fieldState.invalid}
                  value={field.value === 0 ? "" : field.value}
                  onChange={(e) =>
                    field.onChange(
                      e.target.value === "" ? 0 : e.target.valueAsNumber,
                    )
                  }
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
          <Controller
            name="lng"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="create-order-lng">Longitude</FieldLabel>
                <Input
                  {...field}
                  id="create-order-lng"
                  type="number"
                  step="any"
                  aria-invalid={fieldState.invalid}
                  value={field.value === 0 ? "" : field.value}
                  onChange={(e) =>
                    field.onChange(
                      e.target.value === "" ? 0 : e.target.valueAsNumber,
                    )
                  }
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </div>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={handleUseMyLocation}
        >
          Use my location
        </Button>

        <Controller
          name="address"
          control={form.control}
          render={({ field, fieldState }) => (
            <Field data-invalid={fieldState.invalid}>
              <FieldLabel htmlFor="create-order-address">Address</FieldLabel>
              <FieldDescription>
                Enter your delivery address or building name
              </FieldDescription>
              <Input
                {...field}
                id="create-order-address"
                type="text"
                aria-invalid={fieldState.invalid}
                placeholder="e.g. 123 Main St, Apt 4B"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />
      </FieldSet>
    </FieldGroup>
  )
}
