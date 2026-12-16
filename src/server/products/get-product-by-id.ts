import "server-only";

import { io } from "next/cache";

import { PRODUCT_COLUMNS } from "@/server/products/product-columns";
import { getSupabaseAdmin } from "@/server/supabase";

export type Product = {
  id: string;
  name: string;
  description: string | null;
  imageUrl: string;
  externalLink: string;
  /** Average rating from 1 to 5, or `null` before the first review. */
  score: number | null;
  createdAt: string;
};

/** Product by id, or `null` when it does not exist. */
export async function getProductById(id: string): Promise<Product | null> {
  // A prefetch may stop rendering before the query ends, which supabase-js
  // reports as a database failure. This leaves the query out of prefetches.
  await io();

  const { data, error } = await getSupabaseAdmin()
    .from("products")
    .select(PRODUCT_COLUMNS)
    .eq("id", id)
    .maybeSingle<Product>();

  if (error) throw new Error(`Failed to get product: ${error.message}`);

  return data;
}
