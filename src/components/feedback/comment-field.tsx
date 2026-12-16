"use client";

import { useId } from "react";
import { type Control, useController } from "react-hook-form";

import { FieldErrorMessage } from "@/components/feedback/field-error-message";
import { Field, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Textarea } from "@/components/ui/textarea";
import {
  COMMENT_MAX_LENGTH,
  type ProductFeedbackFormValues,
} from "@/lib/validation/product-feedback";

export function CommentField({
  control,
}: {
  control: Control<ProductFeedbackFormValues>;
}) {
  const { field, fieldState } = useController({ control, name: "comment" });
  const id = useId();
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const errorMessage = fieldState.error?.message;

  return (
    <Field data-invalid={fieldState.invalid}>
      <FieldLabel htmlFor={id}>Comentário</FieldLabel>
      <Textarea
        {...field}
        id={id}
        required
        aria-invalid={fieldState.invalid}
        aria-describedby={errorMessage ? `${hintId} ${errorId}` : hintId}
        className="min-h-32 rounded-xl bg-card px-3.5 py-2.5 wrap-anywhere"
      />
      <div className="flex flex-col gap-1">
        <FieldDescription id={hintId}>
          Máximo de {COMMENT_MAX_LENGTH.toLocaleString("pt-BR")} caracteres.
        </FieldDescription>
        {errorMessage && (
          <FieldErrorMessage id={errorId} message={errorMessage} />
        )}
      </div>
    </Field>
  );
}
