import type { Metadata } from "next";
import { connection } from "next/server";
import { Suspense } from "react";

import { ProductList } from "@/components/products/product-list";
import { ProductListSkeleton } from "@/components/products/product-list-skeleton";
import { isShowcase } from "@/config/site";
import { listProducts } from "@/server/products/list-products";

export const metadata: Metadata = {
  title: "Produtos",
};

export default function ProductsPage() {
  return (
    <>
      <header className="mb-10">
        <h1 className="font-heading text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
          Produtos
        </h1>
        <p className="mt-2 text-base text-muted-foreground">
          Selecione um produto para consultar os detalhes.
        </p>
      </header>
      <Suspense fallback={<ProductListSkeleton />}>
        <FirstProducts />
      </Suspense>
    </>
  );
}

async function FirstProducts() {
  // Always fetched on the visit, never during the build (CI has no database).
  if (!isShowcase) await connection();

  const firstPage = await listProducts().catch((error) => {
    console.error("[products]", error);
    return undefined;
  });

  return <ProductList firstPage={firstPage} />;
}
