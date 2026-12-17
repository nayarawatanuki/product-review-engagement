"use client";

import { StatsList } from "@/components/home/stats-list";

import { publishedFeedbacks, showcaseProducts } from "./products";
import { useVisit } from "./store";

export function ShowcaseStats() {
  const visit = useVisit();

  return (
    <StatsList
      stats={{
        feedbacks: publishedFeedbacks.length + (visit?.feedbacks.length ?? 0),
        products: showcaseProducts.length,
        // There are no accounts here, and a total at zero is left out.
        accounts: 0,
      }}
    />
  );
}
