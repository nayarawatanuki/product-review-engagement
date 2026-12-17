import "server-only";

import { connection } from "next/server";

import { ProductCard } from "@/components/products/product-card";
import { ProductGrid } from "@/components/products/product-grid";
import { isShowcase } from "@/config/site";
import { listProducts } from "@/server/products/list-products";

/** Fetches on each visit, so it must be rendered inside a `<Suspense>`. */
export async function RecentProducts({ count }: { count: number }) {
  // Never during the build (CI has no database).
  if (!isShowcase) await connection();

  const page = await listProducts(null, count).catch((error) => {
    console.error("[home]", error);
    return undefined;
  });

  if (!page?.products.length) {
    return (
      <p className="text-base text-muted-foreground">
        {page
          ? "Nenhum produto cadastrado."
          : "Não foi possível carregar os produtos. Tente novamente em alguns instantes."}
      </p>
    );
  }

  return (
    <ProductGrid>
      {page.products.map((product) => (
        <li key={product.id}>
          <ProductCard product={product} heading="h3" />
        </li>
      ))}
    </ProductGrid>
  );
}
