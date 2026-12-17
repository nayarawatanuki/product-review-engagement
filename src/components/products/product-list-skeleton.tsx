import { ProductGrid } from "@/components/products/product-grid";
import { Skeleton } from "@/components/ui/skeleton";

const PLACEHOLDERS = ["first", "second", "third", "fourth", "fifth", "sixth"];

export function ProductListSkeleton({ count = PLACEHOLDERS.length }) {
  return (
    <>
      <output className="sr-only">Carregando produtos…</output>
      <div aria-hidden="true">
        <ProductGrid>
          {PLACEHOLDERS.slice(0, count).map((placeholder) => (
            <li key={placeholder}>
              <Skeleton className="aspect-4/3 rounded-2xl" />
              <Skeleton className="mt-5 h-6 w-2/3" />
              <Skeleton className="mt-3 h-5 w-full" />
              <Skeleton className="mt-3 h-5 w-1/2" />
            </li>
          ))}
        </ProductGrid>
      </div>
    </>
  );
}
