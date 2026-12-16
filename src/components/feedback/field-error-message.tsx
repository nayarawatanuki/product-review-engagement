import { CircleAlert } from "lucide-react";

/** Error linked to its field by `id` (same look and rules as `TextField`). */
export function FieldErrorMessage({
  id,
  message,
}: {
  id: string;
  message: string;
}) {
  return (
    <p id={id} className="flex items-start gap-1.5 text-sm text-destructive">
      <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
      {message}
    </p>
  );
}
