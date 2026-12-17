import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { showcaseProducts } from "@/showcase/products";
import { ShowcaseProductView } from "@/showcase/showcase-product-view";

// Next.js generates no `PageProps` for files with a compound extension.
type ProductPageProps = { params: Promise<{ id: string }> };

const getProduct = async ({ params }: ProductPageProps) => {
  const { id } = await params;
  return showcaseProducts.find((product) => product.id === id) ?? notFound();
};

export const generateStaticParams = () =>
  showcaseProducts.map(({ id }) => ({ id }));

export const generateMetadata = async (
  props: ProductPageProps,
): Promise<Metadata> => ({ title: (await getProduct(props)).name });

export default async function ProductPage(props: ProductPageProps) {
  return <ShowcaseProductView product={await getProduct(props)} />;
}
