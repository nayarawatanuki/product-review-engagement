import "server-only";

import { nanoid } from "nanoid";

import type { CreateProductInput } from "@/lib/validation/product";
import { getSupabaseAdmin } from "@/server/supabase";

export async function createProduct(input: CreateProductInput) {
  const id = nanoid();
  const { error } = await getSupabaseAdmin().from("products").insert({
    id,
    name: input.name,
    description: input.description,
    image_url: input.image,
    external_link: input.link,
  });

  if (error) throw new Error(`Failed to create product: ${error.message}`);

  return { id };
}
