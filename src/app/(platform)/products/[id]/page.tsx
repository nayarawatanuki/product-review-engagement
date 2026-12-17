import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache, type ReactNode, Suspense } from "react";

import { FeedbackForm } from "@/components/feedback/feedback-form";
import { FeedbackList } from "@/components/feedback/feedback-list";
import { SignInPrompt } from "@/components/feedback/sign-in-prompt";
import { AiSummary } from "@/components/products/ai-summary";
import { ProductDetails } from "@/components/products/product-details";
import { Skeleton } from "@/components/ui/skeleton";
import { getCurrentAccount } from "@/server/auth/current-account";
import { listProductFeedbacks } from "@/server/feedbacks/list-product-feedbacks";
import { getProductById } from "@/server/products/get-product-by-id";

// One query per request, shared by the metadata and the page.
const getProduct = cache(getProductById);

type ProductPageProps = PageProps<"/products/[id]">;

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

  // Ids carry the product id because Next.js keeps visited pages hidden in the
  // same document, where a repeated id could name a section after another product.
  return (
    <>
      {/* The summary changes after a review is sent. Without anchors up here,
          the browser holds the reviews and the form in place instead. */}
      <div className="[overflow-anchor:none]">
        <ProductDetails product={product} />
        {product.aiSummary && (
          <AiSummary productId={product.id} summary={product.aiSummary} />
        )}
      </div>
      <ProductSection id={`feedbacks-${product.id}`} title="Avaliações">
        <FeedbackList feedbacks={feedbacks} />
      </ProductSection>
      <ProductSection id={`new-feedback-${product.id}`} title="Nova avaliação">
        <div className="rounded-2xl border bg-card p-5 sm:p-8">
          {account ? (
            <FeedbackForm
              productId={product.id}
              aiSummary={product.aiSummary}
            />
          ) : (
            <SignInPrompt />
          )}
        </div>
      </ProductSection>
    </>
  );
}

function ProductSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      aria-labelledby={id}
      className="mt-12 grid gap-6 border-t pt-10 lg:grid-cols-[1fr_2fr] lg:gap-12"
    >
      <h2 id={id} className="font-heading text-2xl font-medium tracking-tight">
        {title}
      </h2>
      <div className="min-w-0">{children}</div>
    </section>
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
