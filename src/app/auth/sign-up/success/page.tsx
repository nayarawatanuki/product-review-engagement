import type { Metadata } from "next";
import Link from "next/link";

import { BowIcon } from "@/components/brand/bow-icon";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Conta criada",
};

// Navigation targets are links, not buttons: they change the page, so
// screen readers announce them as links and they work with open-in-new-tab.
const actionClassName = "h-11 w-full rounded-xl text-base";

export default function SignUpSuccessPage() {
  return (
    <div className="text-center">
      <span className="mx-auto mb-6 grid size-16 place-items-center rounded-3xl bg-accent text-primary">
        <BowIcon className="size-9" />
      </span>
      <h1 className="font-heading text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
        Conta criada com sucesso
      </h1>
      <p className="mx-auto mt-3 max-w-sm text-base text-muted-foreground">
        Seu cadastro foi concluído. Para acessar a plataforma, use seu e-mail e
        senha.
      </p>
      <div className="mt-8 flex flex-col gap-3">
        <Link
          href="/auth/sign-in"
          className={cn(buttonVariants({ size: "lg" }), actionClassName)}
        >
          Acessar a plataforma
        </Link>
        <Link
          href="/auth/sign-up"
          className={cn(
            buttonVariants({ variant: "outline", size: "lg" }),
            actionClassName,
          )}
        >
          Criar outra conta
        </Link>
      </div>
    </div>
  );
}
