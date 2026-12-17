import "server-only";

import { isShowcase } from "@/config/site";
import type { ProductCursor } from "@/lib/validation/product";
import type { Product } from "@/server/products/get-product-by-id";
import { PRODUCT_COLUMNS } from "@/server/products/product-columns";
import { getSupabaseAdmin } from "@/server/supabase";
import { showcaseProducts } from "@/showcase/products";

const PAGE_SIZE = 12;

export type ProductPage = {
  products: Product[];
  /** Where the next page starts, or `null` on the last one. */
  nextCursor: ProductCursor | null;
};

/**
 * One page of products, newest first. The cursor (instead of an offset) keeps
 * products from repeating or being skipped when one is added while scrolling.
 */
export async function listProducts(
  cursor?: ProductCursor | null,
  pageSize = PAGE_SIZE,
): Promise<ProductPage> {
  if (isShowcase) {
    return { products: showcaseProducts.slice(0, pageSize), nextCursor: null };
  }

  let query = getSupabaseAdmin()
    .from("products")
    .select(PRODUCT_COLUMNS)
    .order("created_at", { ascending: false })
    .order("id", { ascending: false })
    // The extra row only tells whether there is a next page.
    .limit(pageSize + 1);

  if (cursor) {
    // Same as (created_at, id) < (cursor.createdAt, cursor.id). `lte` lets the
    // index skip the previous pages. Values come from productCursorSchema,
    // whose formats cannot break out of the filter.
    query = query
      .lte("created_at", cursor.createdAt)
      .or(`created_at.lt."${cursor.createdAt}",id.lt."${cursor.id}"`);
  }

  const { data, error } = await query.overrideTypes<
    Product[],
    { merge: false }
  >();
  if (error) throw new Error(`Failed to list products: ${error.message}`);

  const products = data.slice(0, pageSize);
  const last = products.at(-1);
  const nextCursor =
    last && data.length > pageSize
      ? { createdAt: last.createdAt, id: last.id }
      : null;

  return { products, nextCursor };
}
