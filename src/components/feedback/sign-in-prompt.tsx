import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function SignInPrompt() {
  return (
    <>
      <p className="text-base">
        Para avaliar este produto, é necessário acessar a plataforma com a sua
        conta.
      </p>
      <Link
        href="/auth/sign-in"
        className={cn(
          buttonVariants({ size: "lg" }),
          "mt-5 h-11 w-full rounded-xl px-6 text-base sm:w-fit",
        )}
      >
        Acessar a plataforma
      </Link>
    </>
  );
}
