import { Star } from "lucide-react";

import { MAX_SCORE } from "@/lib/validation/product-feedback";

const STARS = Array.from({ length: MAX_SCORE }, (_, index) => index + 1);

/**
 * Decorative stars, filled in proportion to the score. Always render the
 * value as text next to them: they are hidden from screen readers.
 */
export function StarRating({ score }: { score: number }) {
  return (
    <span aria-hidden="true" className="relative inline-flex shrink-0">
      <StarRow className="text-input" />
      <span
        className="absolute inset-y-0 left-0 overflow-hidden"
        style={{ width: `${(score / MAX_SCORE) * 100}%` }}
      >
        <StarRow className="text-primary *:fill-current" />
      </span>
    </span>
  );
}

function StarRow({ className }: { className: string }) {
  return (
    <span className={`flex w-max ${className}`}>
      {STARS.map((star) => (
        <Star key={star} className="size-5" />
      ))}
    </span>
  );
}
