import "server-only";

import { nanoid } from "nanoid";

import type { ProductFeedbackInput } from "@/lib/validation/product-feedback";
import { getSupabaseAdmin } from "@/server/supabase";

const FOREIGN_KEY_VIOLATION = "23503";
const PRODUCT_FOREIGN_KEY = "products_feedbacks_product_id_fkey";

export class ProductNotFoundError extends Error {
  constructor() {
    super("Product not found");
    this.name = "ProductNotFoundError";
  }
}

export async function createProductFeedback(
  input: ProductFeedbackInput,
  accountId: string,
) {
  const id = nanoid();
  const { error } = await getSupabaseAdmin().from("products_feedbacks").insert({
    id,
    score: input.score,
    comment: input.comment,
    created_by: accountId,
    product_id: input.productId,
  });

  // The author is a foreign key too, so the code alone is not enough: only
  // the constraint name tells which of the two rows is missing.
  if (
    error?.code === FOREIGN_KEY_VIOLATION &&
    error.message.includes(PRODUCT_FOREIGN_KEY)
  ) {
    throw new ProductNotFoundError();
  }
  if (error) {
    throw new Error(`Failed to create product feedback: ${error.message}`);
  }

  return { id };
}
