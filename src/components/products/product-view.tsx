import type { ReactNode } from "react";

import { FeedbackForm } from "@/components/feedback/feedback-form";
import { FeedbackList } from "@/components/feedback/feedback-list";
import { SignInPrompt } from "@/components/feedback/sign-in-prompt";
import { AiSummary } from "@/components/products/ai-summary";
import { ProductDetails } from "@/components/products/product-details";
import type { ProductFeedback } from "@/server/feedbacks/list-product-feedbacks";
import type { ProductWithSummary } from "@/server/products/get-product-by-id";

/** Content of the product page, the same wherever the data comes from. */
export function ProductView({
  product,
  feedbacks,
  canReview,
}: {
  product: ProductWithSummary;
  feedbacks: ProductFeedback[];
  canReview: boolean;
}) {
  // Ids carry the product id because Next.js keeps visited pages hidden in the
  // same document, where a repeated id could name a section after another product.
  return (
    <>
      {/* The summary changes after a review is sent. Without anchors up here,
          the browser holds the reviews and the form in place instead. */}
      <div className="[overflow-anchor:none]">
        <ProductDetails product={product} />
        {product.aiSummary && (
          <AiSummary productId={product.id} summary={product.aiSummary} />
        )}
      </div>
      <ProductSection id={`feedbacks-${product.id}`} title="Avaliações">
        <FeedbackList feedbacks={feedbacks} />
      </ProductSection>
      <ProductSection id={`new-feedback-${product.id}`} title="Nova avaliação">
        <div className="rounded-2xl border bg-card p-5 sm:p-8">
          {canReview ? (
            <FeedbackForm
              productId={product.id}
              aiSummary={product.aiSummary}
            />
          ) : (
            <SignInPrompt />
          )}
        </div>
      </ProductSection>
    </>
  );
}

function ProductSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      aria-labelledby={id}
      className="mt-12 grid gap-6 border-t pt-10 lg:grid-cols-[1fr_2fr] lg:gap-12"
    >
      <h2 id={id} className="font-heading text-2xl font-medium tracking-tight">
        {title}
      </h2>
      <div className="min-w-0">{children}</div>
    </section>
  );
}
