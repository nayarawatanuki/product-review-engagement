import Image from "next/image";

import { StarRating } from "@/components/feedback/star-rating";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { MAX_SCORE } from "@/lib/validation/product-feedback";
import type { Product } from "@/server/products/get-product-by-id";

const averageFormatter = new Intl.NumberFormat("pt-BR", {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
});

export function ProductDetails({ product }: { product: Product }) {
  return (
    <section
      aria-labelledby="product-name"
      className="grid gap-8 md:grid-cols-2 md:items-center lg:gap-12"
    >
      {/* Fixed ratio: the space is reserved before the image arrives. */}
      <div className="relative aspect-square overflow-hidden rounded-3xl border bg-card max-md:max-h-96 max-md:w-full">
        {/* Images come from any host, so they skip the Next.js optimizer:
            allowing every host would let anyone use our server as a proxy. */}
        <Image
          src={product.imageUrl}
          alt={`Imagem do produto ${product.name}`}
          fill
          unoptimized
          loading="eager"
          className="object-contain p-4"
        />
      </div>

      <div className="min-w-0">
        <h1
          id="product-name"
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
