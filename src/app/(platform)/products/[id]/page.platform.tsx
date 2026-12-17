import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache, Suspense } from "react";

import { ProductView } from "@/components/products/product-view";
import { Skeleton } from "@/components/ui/skeleton";
import { getCurrentAccount } from "@/server/auth/current-account";
import { listProductFeedbacks } from "@/server/feedbacks/list-product-feedbacks";
import { getProductById } from "@/server/products/get-product-by-id";

// One query per request, shared by the metadata and the page.
const getProduct = cache(getProductById);

// Next.js generates no `PageProps` for files with a compound extension.
type ProductPageProps = { params: Promise<{ id: string }> };

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { id } = await params;
  const product = await getProduct(id);

  return { title: product?.name ?? "Produto não encontrado" };
}

export default function ProductPage({ params }: ProductPageProps) {
  return (
    // The product id and the session only exist at request time, so the
    // content streams in and the skeleton is what gets prerendered.
    <Suspense fallback={<ProductSkeleton />}>
      <ProductContent params={params} />
    </Suspense>
  );
}

async function ProductContent({ params }: Pick<ProductPageProps, "params">) {
  const { id } = await params;
  const [product, feedbacks, account] = await Promise.all([
    getProduct(id),
    listProductFeedbacks(id),
    getCurrentAccount(),
  ]);

  if (!product) notFound();

  return (
    <ProductView
      product={product}
      feedbacks={feedbacks}
      canReview={account !== null}
    />
  );
}

function ProductSkeleton() {
  return (
    <>
      <output className="sr-only">Carregando produto…</output>
      <div
        aria-hidden="true"
        className="grid gap-8 md:grid-cols-2 md:items-center lg:gap-12"
      >
        <Skeleton className="aspect-4/3 rounded-2xl" />
        <div>
          <Skeleton className="h-10 w-3/4" />
          <Skeleton className="mt-4 h-6 w-1/2" />
          <Skeleton className="mt-5 h-24" />
          <Skeleton className="mt-8 h-11 rounded-xl" />
        </div>
      </div>
    </>
  );
}
