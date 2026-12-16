import { ExternalLink } from "lucide-react";
import Link from "next/link";

import { ProductImage } from "@/components/products/product-image";
import type { Product } from "@/server/products/get-product-by-id";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="flex h-full flex-col">
      <ProductImage src={product.imageUrl} name={product.name} />

      <h2 className="mt-3 font-heading text-xl leading-snug font-medium wrap-anywhere text-foreground">
        <Link
          href={`/products/${product.id}`}
          className="flex min-h-11 w-fit items-center rounded-sm underline-offset-4 hover:underline"
        >
          {product.name}
        </Link>
      </h2>

      {/* The product page has the full description. */}
      {product.description && (
        <p className="mt-1 line-clamp-3 text-base wrap-anywhere text-muted-foreground">
          {product.description}
        </p>
      )}

      {/* The product name makes each link unique out of context (WCAG 2.4.9),
          after the visible text, so both start the same way (WCAG 2.5.3). */}
      <a
        href={product.externalLink}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-auto flex min-h-11 w-fit items-center gap-2 rounded-sm pt-1 text-sm font-medium text-primary underline underline-offset-4 hover:text-primary-hover"
      >
        <span>
          Acessar o site do produto (abre em nova aba)
          <span className="sr-only">: {product.name}</span>
        </span>
        <ExternalLink aria-hidden="true" className="size-4 shrink-0" />
      </a>
    </article>
  );
}
