"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import { Controller, useForm, type Resolver } from "react-hook-form"
import z from "zod"

import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  Input,
} from "@/modules/shared/ui"

const lockerFormSchema = z.object({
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

export type LockerFormValues = z.infer<typeof lockerFormSchema>

export interface LockerFormProps {
  onSubmit: (data: LockerFormValues) => void | Promise<void>
  defaultValues?: Partial<LockerFormValues>
  formId?: string
  disabled?: boolean
}

export function LockerForm({
  onSubmit,
  defaultValues,
  formId = "locker-form",
  disabled = false,
}: LockerFormProps) {
  const form = useForm<LockerFormValues>({
    resolver: zodResolver(lockerFormSchema) as Resolver<LockerFormValues>,
    defaultValues: {
      name: "",
      address: "",
      coordinates: { latitude: 0, longitude: 0 },
      slots: 1,
      ...defaultValues,
    },
  })

  return (
    <form
      id={formId}
      onSubmit={disabled ? (e) => e.preventDefault() : form.handleSubmit(onSubmit)}
    >
      <FieldGroup>
        <FieldSet>
          <FieldLegend>Locker details</FieldLegend>
          <FieldDescription>
            Basic information about the locker and its capacity.
          </FieldDescription>
          <FieldGroup>
            <Controller
              name="name"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="locker-name">Name</FieldLabel>
                  <Input
                    {...field}
                    id="locker-name"
                    type="text"
                    aria-invalid={fieldState.invalid}
                    placeholder="e.g. Downtown Locker"
                    disabled={disabled}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <Controller
              name="slots"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="locker-slots">Slots</FieldLabel>
                  <Input
                    {...field}
                    id="locker-slots"
                    type="number"
                    aria-invalid={fieldState.invalid}
                    placeholder="Number of slots"
                    min={1}
                    value={field.value ?? ""}
                    onChange={(e) =>
                      field.onChange(
                        e.target.value === ""
                          ? undefined
                          : e.target.valueAsNumber,
                      )
                    }
                    disabled={disabled}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
          </FieldGroup>
        </FieldSet>
        <FieldSeparator />
        <FieldSet>
          <FieldLegend>Address</FieldLegend>
          <FieldDescription>
            Physical address and geographic coordinates of the locker.
          </FieldDescription>
          <FieldGroup>
            <Controller
              name="address"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <FieldLabel htmlFor="locker-address">Address</FieldLabel>
                  <Input
                    {...field}
                    id="locker-address"
                    type="text"
                    aria-invalid={fieldState.invalid}
                    placeholder="Street, city, postal code"
                    disabled={disabled}
                  />
                  {fieldState.invalid && (
                    <FieldError errors={[fieldState.error]} />
                  )}
                </Field>
              )}
            />
            <div className="flex gap-4">
              <Controller
                name="coordinates.latitude"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field className="flex-1" data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="locker-latitude">Latitude</FieldLabel>
                    <Input
                      {...field}
                      id="locker-latitude"
                      aria-invalid={fieldState.invalid}
                      placeholder="-90 to 90"
                      type="number"
                      step="any"
                      min={-90}
                      max={90}
                      value={field.value ?? ""}
                      onChange={(e) =>
                        field.onChange(
                          e.target.value === ""
                            ? undefined
                            : e.target.valueAsNumber,
                        )
                      }
                      disabled={disabled}
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              <Controller
                name="coordinates.longitude"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field className="flex-1" data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="locker-longitude">
                      Longitude
                    </FieldLabel>
                    <Input
                      {...field}
                      id="locker-longitude"
                      aria-invalid={fieldState.invalid}
                      placeholder="-180 to 180"
                      type="number"
                      step="any"
                      min={-180}
                      max={180}
                      value={field.value ?? ""}
                      onChange={(e) =>
                        field.onChange(
                          e.target.value === ""
                            ? undefined
                            : e.target.valueAsNumber,
                        )
                      }
                      disabled={disabled}
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            </div>
          </FieldGroup>
        </FieldSet>
      </FieldGroup>
    </form>
  )
}
