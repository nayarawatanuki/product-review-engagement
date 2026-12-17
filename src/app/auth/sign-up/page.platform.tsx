import type { Metadata } from "next";
import Link from "next/link";

import { SignUpForm } from "@/components/auth/sign-up-form";

export const metadata: Metadata = {
  title: "Criar conta",
};

export default function SignUpPage() {
  return (
    <>
      <header className="mb-8">
        <h1 className="font-heading text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
          Criar conta
        </h1>
        <p className="mt-2 text-base text-muted-foreground">
          Preencha os campos abaixo para criar sua conta. Todos são
          obrigatórios.
        </p>
      </header>
      <SignUpForm />
      <p className="mt-6 flex flex-wrap items-center gap-x-2 text-base text-muted-foreground">
        Já tem uma conta?
        <Link
          href="/auth/sign-in"
          className="inline-flex min-h-11 items-center font-medium text-primary underline underline-offset-4"
        >
          Acessar a plataforma
        </Link>
      </p>
    </>
  );
}
