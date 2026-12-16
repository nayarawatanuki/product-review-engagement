import "server-only";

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

/**
 * Product by id, or `null` when it does not exist. Placeholder until the home
 * feature lands (plans/home.md): there is no products table yet.
 */
export async function getProductById(_id: string): Promise<Product | null> {
  return null;
}
