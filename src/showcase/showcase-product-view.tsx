"use client";

import { ProductView } from "@/components/products/product-view";
import type { ProductWithSummary } from "@/server/products/get-product-by-id";

import { averageScore, publishedFeedbacks } from "./products";
import { useVisit } from "./store";

/** Adds the reviews kept in this browser to the published ones. */
export function ShowcaseProductView({
  product,
}: {
  product: ProductWithSummary;
}) {
  const visit = useVisit();
  const feedbacks = [
    ...(visit?.feedbacks ?? []).map((feedback) => ({
      ...feedback,
      authorFirstName: visit?.firstName ?? "",
    })),
    ...publishedFeedbacks,
  ].filter(({ productId }) => productId === product.id);

  return (
    <ProductView
      product={{ ...product, score: averageScore(feedbacks) }}
      feedbacks={feedbacks}
      canReview={visit !== null}
    />
  );
}
