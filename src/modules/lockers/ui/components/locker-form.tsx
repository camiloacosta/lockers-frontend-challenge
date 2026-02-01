"use client"

import { useActionState } from "react"
import { Loader2Icon } from "lucide-react"

import { cn } from "@/lib/utils"
import {
  Button,
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  Input,
} from "@/modules/shared/ui"

export function LockerForm({
  className,
  onCancel,
  onSubmit,
}: {
  className?: string
  onCancel?: () => void
  onSubmit: (prevState: unknown, formData: FormData) => void
}) {
  const [, formAction, isPending] = useActionState(onSubmit, undefined)

  return (
    <form className={cn(className)} action={formAction}>
      <FieldGroup>
        <FieldSet>
          <FieldLegend>Locker details</FieldLegend>
          <FieldDescription>
            Basic information about the locker and its capacity.
          </FieldDescription>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="locker-name">Name</FieldLabel>
              <Input
                id="locker-name"
                type="text"
                name="name"
                placeholder="e.g. Downtown Locker"
              />
            </Field>
            <Field>
              <FieldLabel htmlFor="locker-slots">Slots</FieldLabel>
              <Input
                id="locker-slots"
                type="number"
                name="slots"
                placeholder="Number of slots"
                min={1}
              />
            </Field>
          </FieldGroup>
        </FieldSet>
        <FieldSeparator />
        <FieldSet>
          <FieldLegend>Address</FieldLegend>
          <FieldDescription>
            Physical address and geographic coordinates of the locker.
          </FieldDescription>
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="locker-address">Address</FieldLabel>
              <Input
                id="locker-address"
                type="text"
                name="address"
                placeholder="Street, city, postal code"
              />
            </Field>
            <div className="flex gap-4">
              <Field className="flex-1">
                <FieldLabel htmlFor="locker-latitude">Latitude</FieldLabel>
                <Input
                  id="locker-latitude"
                  name="latitude"
                  placeholder="-90 to 90"
                  step="any"
                  min={-90}
                  max={90}
                />
              </Field>
              <Field className="flex-1">
                <FieldLabel htmlFor="locker-longitude">Longitude</FieldLabel>
                <Input
                  id="locker-longitude"
                  name="longitude"
                  placeholder="-180 to 180"
                  step="any"
                  min={-180}
                  max={180}
                />
              </Field>
            </div>
          </FieldGroup>
        </FieldSet>
        <Field>
          <div className="flex justify-end gap-2 mt-4">
            <Button
              disabled={isPending}
              type="button"
              variant="outline"
              size="sm"
              onClick={onCancel}
            >
              Cancel
            </Button>
            <Button type="submit" size="sm" disabled={isPending}>
              {isPending && <Loader2Icon className="w-4 h-4 animate-spin" />}
              Save
            </Button>
          </div>
        </Field>
      </FieldGroup>
    </form>
  )
}
