import { StarRating } from "@/components/feedback/star-rating";
import { MAX_SCORE } from "@/lib/validation/product-feedback";
import type { ProductFeedback } from "@/server/feedbacks/list-product-feedbacks";

// Fixed time zone: the date must not depend on where the server runs.
const dateFormatter = new Intl.DateTimeFormat("pt-BR", {
  dateStyle: "long",
  timeZone: "America/Sao_Paulo",
});

export function FeedbackList({ feedbacks }: { feedbacks: ProductFeedback[] }) {
  if (feedbacks.length === 0) {
    return (
      <p className="text-base text-muted-foreground">
        Este produto ainda não tem avaliações.
      </p>
    );
  }

  return (
    <ul role="list" className="divide-y divide-border">
      {feedbacks.map((feedback) => (
        <li key={feedback.id} className="py-6 first:pt-0 last:pb-0">
          <p className="font-medium wrap-anywhere">
            {feedback.authorFirstName}
          </p>
          <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm">
            <StarRating score={feedback.score} />
            <p>
              Nota {feedback.score} de {MAX_SCORE}
            </p>
            <p className="text-muted-foreground">
              <time dateTime={feedback.createdAt}>
                {dateFormatter.format(new Date(feedback.createdAt))}
              </time>
            </p>
          </div>
          {/* Plain text: React escapes it, CSS keeps the line breaks. */}
          <p className="mt-3 max-w-prose text-base whitespace-pre-line wrap-anywhere">
            {feedback.comment}
          </p>
        </li>
      ))}
    </ul>
  );
}
