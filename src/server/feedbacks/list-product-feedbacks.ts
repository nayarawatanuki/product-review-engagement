import "server-only";

import { getSupabaseAdmin } from "@/server/supabase";

/** Public data only: the page is open, so the author is just a first name. */
export type ProductFeedback = {
  id: string;
  score: number;
  comment: string;
  createdAt: string;
  authorFirstName: string;
};

type FeedbackRow = {
  id: string;
  score: number;
  comment: string;
  created_at: string;
  author: { first_name: string };
};

/** Reviews of a product, newest first. */
export async function listProductFeedbacks(
  productId: string,
): Promise<ProductFeedback[]> {
  const { data, error } = await getSupabaseAdmin()
    .from("products_feedbacks")
    .select("id, score, comment, created_at, author:accounts(first_name)")
    .eq("product_id", productId)
    .order("created_at", { ascending: false })
    .overrideTypes<FeedbackRow[], { merge: false }>();

  if (error) {
    throw new Error(`Failed to list product feedbacks: ${error.message}`);
  }

  return data.map((row) => ({
    id: row.id,
    score: row.score,
    comment: row.comment,
    createdAt: row.created_at,
    authorFirstName: row.author.first_name,
  }));
}
