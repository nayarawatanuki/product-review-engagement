import { StarRating } from "@/components/feedback/star-rating";
import { ProductImage } from "@/components/products/product-image";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { MAX_SCORE } from "@/lib/validation/product-feedback";
import type { Product } from "@/server/products/get-product-by-id";

const averageFormatter = new Intl.NumberFormat("pt-BR", {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

export function ProductDetails({ product }: { product: Product }) {
  const titleId = `product-${product.id}`;

  return (
    <section
      aria-labelledby={titleId}
      className="grid gap-8 md:grid-cols-2 md:items-center lg:gap-12"
    >
      <ProductImage src={product.imageUrl} name={product.name} eager />

      <div className="min-w-0">
        <h1
          id={titleId}
          className="font-heading text-3xl font-medium tracking-tight text-foreground wrap-anywhere sm:text-4xl"
        >
          {product.name}
        </h1>

        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-base">
          {product.score === null ? (
            <p>Nota média: ainda sem avaliações</p>
          ) : (
            <>
              <StarRating score={product.score} />
              <p>
                Nota média: {averageFormatter.format(product.score)} de{" "}
                {MAX_SCORE}
              </p>
            </>
          )}
        </div>

        {product.description && (
          <p className="mt-5 max-w-prose text-base whitespace-pre-line text-muted-foreground wrap-anywhere">
            {product.description}
          </p>
        )}

        <a
          href={product.externalLink}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            buttonVariants({ variant: "outline", size: "lg" }),
            "mt-8 h-auto min-h-11 w-full rounded-xl px-5 py-2 text-left text-base whitespace-normal sm:w-fit",
          )}
        >
          Acessar o site do produto (abre em nova aba)
        </a>
      </div>
    </section>
  );
}
