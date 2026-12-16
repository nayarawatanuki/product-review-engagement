"use client";

import { Star } from "lucide-react";
import { useId } from "react";
import { type Control, useController } from "react-hook-form";

import { FieldErrorMessage } from "@/components/feedback/field-error-message";
import { cn } from "@/lib/utils";
import {
  MAX_SCORE,
  MIN_SCORE,
  type ProductFeedbackFormValues,
} from "@/lib/validation/product-feedback";

const SCORES = Array.from(
  { length: MAX_SCORE - MIN_SCORE + 1 },
  (_, index) => MIN_SCORE + index,
);

/**
 * Score picker: native radio buttons drawn as stars, so arrow keys and screen
 * readers work as in any radio group. Every star shows its number and the
 * choice is repeated in text, so the value never depends on color.
 */
export function RatingField({
  control,
}: {
  control: Control<ProductFeedbackFormValues>;
}) {
  const { field, fieldState } = useController({ control, name: "score" });
  const id = useId();
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  const errorMessage = fieldState.error?.message;

  return (
    <fieldset
      aria-describedby={errorMessage ? `${hintId} ${errorId}` : hintId}
      className="min-w-0"
    >
      <legend className="text-sm font-medium">Nota</legend>
      <p id={hintId} className="mt-1 text-sm text-muted-foreground">
        {MIN_SCORE} é a nota mais baixa e {MAX_SCORE}, a mais alta.
      </p>

      <div className="mt-2 flex gap-1">
        {SCORES.map((score) => (
          <label
            key={score}
            className="relative flex min-h-14 min-w-11 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-xl text-sm hover:bg-accent has-checked:bg-accent has-checked:font-semibold has-checked:text-accent-foreground"
          >
            <input
              // React Hook Form focuses this element when the score is missing.
              ref={score === MIN_SCORE ? field.ref : undefined}
              type="radio"
              name={field.name}
              value={score}
              checked={field.value === score}
              onChange={() => field.onChange(score)}
              onBlur={field.onBlur}
              required
              // Focus lands here after an invalid submission, and not every
              // screen reader reads the description of the group.
              aria-describedby={errorMessage && errorId}
              className="absolute inset-0 cursor-pointer appearance-none rounded-xl"
            />
            <Star
              aria-hidden="true"
              className={cn(
                "size-6 text-primary",
                score <= (field.value ?? 0) && "fill-current",
              )}
            />
            <span>
              {score}
              <span className="sr-only">
                {score === 1 ? " estrela" : " estrelas"}
              </span>
            </span>
          </label>
        ))}
      </div>

      <div className="mt-2 flex flex-col gap-1 text-sm">
        <p>
          {field.value
            ? `Nota selecionada: ${field.value} de ${MAX_SCORE}`
            : "Nenhuma nota selecionada"}
        </p>
        {errorMessage && (
          <FieldErrorMessage id={errorId} message={errorMessage} />
        )}
      </div>
    </fieldset>
  );
}
