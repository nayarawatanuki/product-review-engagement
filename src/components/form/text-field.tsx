"use client";

import { CircleAlert } from "lucide-react";
import { type ComponentProps, useId } from "react";
import {
  type Control,
  Controller,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";

import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

type InputProps = Omit<
  ComponentProps<"input">,
  "id" | "name" | "value" | "defaultValue" | "onChange" | "onBlur"
>;

type TextFieldProps<TValues extends FieldValues, TContext, TOutput> = {
  control: Control<TValues, TContext, TOutput>;
  name: FieldPath<TValues>;
  label: string;
  description?: string;
} & InputProps;

/**
 * Labeled input bound to React Hook Form. The description and the error are
 * linked to the input with `aria-describedby`, so screen readers read them
 * together with the label. Pass `required` to expose the field as mandatory
 * (the form uses `noValidate`, so the browser does not show its own bubbles).
 */
export function TextField<TValues extends FieldValues, TContext, TOutput>({
  control,
  name,
  label,
  description,
  className,
  ...inputProps
}: TextFieldProps<TValues, TContext, TOutput>) {
  const id = useId();
  const descriptionId = `${id}-description`;
  const errorId = `${id}-error`;

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => {
        const describedBy =
          [description && descriptionId, fieldState.invalid && errorId]
            .filter(Boolean)
            .join(" ") || undefined;

        return (
          <Field data-invalid={fieldState.invalid}>
            <FieldLabel htmlFor={id}>{label}</FieldLabel>
            <Input
              {...inputProps}
              {...field}
              id={id}
              className={cn("h-11 rounded-xl bg-card px-3.5", className)}
              aria-invalid={fieldState.invalid}
              aria-describedby={describedBy}
            />
            {(description || fieldState.error?.message) && (
              <div className="flex flex-col gap-1">
                {description && (
                  <FieldDescription id={descriptionId}>
                    {description}
                  </FieldDescription>
                )}
                {fieldState.error?.message && (
                  // Not a live region (`role="alert"`): with several invalid
                  // fields, simultaneous alerts interrupt each other. Focus
                  // moves to the first invalid field, whose error is read via
                  // aria-describedby. The icon keeps errors clear without color.
                  <p
                    id={errorId}
                    className="flex items-start gap-1.5 text-sm text-destructive"
                  >
                    <CircleAlert
                      aria-hidden="true"
                      className="mt-0.5 size-4 shrink-0"
                    />
                    {fieldState.error.message}
                  </p>
                )}
              </div>
            )}
          </Field>
        );
      }}
    />
  );
}
