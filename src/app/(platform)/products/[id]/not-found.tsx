import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function ProductNotFound() {
  return (
    <div className="max-w-md">
      <h1 className="font-heading text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
        Produto não encontrado
      </h1>
      <p className="mt-3 text-base text-muted-foreground">
        O produto acessado não existe ou não está mais disponível.
      </p>
      <Link
        href="/products"
        className={cn(
          buttonVariants({ size: "lg" }),
          "mt-8 h-11 w-full rounded-xl text-base",
        )}
      >
        Ver produtos
      </Link>
    </div>
  );
}
