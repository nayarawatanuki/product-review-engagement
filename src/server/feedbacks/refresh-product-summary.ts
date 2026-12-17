import "server-only";

import { mastra } from "@/mastra";
import { getServerEnv } from "@/server/env";
import { getSupabaseAdmin } from "@/server/supabase";

const MAX_REVIEWS = 100;
// About 4,500 tokens. Groq's free plan allows 8,000 per minute, answer included.
const MAX_INPUT_LENGTH = 16_000;

/** Rewrites the AI summary of a product from its newest reviews. */
export async function refreshProductSummary(productId: string) {
  if (!getServerEnv().GROQ_API_KEY) return;

  const { data: reviews, error } = await getSupabaseAdmin()
    .from("products_feedbacks")
    .select("score, comment, created_at")
    .eq("product_id", productId)
    .order("created_at", { ascending: false })
    .limit(MAX_REVIEWS);
  if (error) throw new Error(`Failed to list reviews: ${error.message}`);
  if (reviews.length === 0) return;

  let length = 0;
  const input = reviews
    // JSON keeps each comment on its own line, so it cannot pose as another.
    .map(({ score, comment }) =>
      JSON.stringify({ nota: score, comentario: comment }),
    )
    .filter((line) => {
      length += line.length;
      return length <= MAX_INPUT_LENGTH;
    })
    .join("\n");

  const { text, finishReason } = await mastra
    .getAgent("summaryAgent")
    .generate(input, {
      modelSettings: {
        maxOutputTokens: 1_500, // includes the model's reasoning
        temperature: 0.2,
        timeout: { totalMs: 30_000 },
      },
    });
  if (!text.trim() || finishReason !== "stop") {
    throw new Error(`Incomplete summary (${finishReason})`);
  }

  const newestReviewAt = reviews[0].created_at;
  const { error: saveError } = await getSupabaseAdmin()
    .from("products")
    .update({ ai_summary: text.trim(), ai_summary_at: newestReviewAt })
    .eq("id", productId)
    // A slow generation must not overwrite the result of a newer one.
    .or(`ai_summary_at.is.null,ai_summary_at.lt."${newestReviewAt}"`);
  if (saveError) throw new Error(`Failed to save: ${saveError.message}`);
}
