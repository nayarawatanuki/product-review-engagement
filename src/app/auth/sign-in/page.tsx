import type { Metadata } from "next";
import Link from "next/link";

import { SignInForm } from "@/components/auth/sign-in-form";

export const metadata: Metadata = {
  title: "Acessar a plataforma",
};

export default function SignInPage() {
  return (
    <>
      <header className="mb-8">
        <h1 className="font-heading text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
          Acessar a plataforma
        </h1>
        <p className="mt-2 text-base text-muted-foreground">
          Informe o e-mail e a senha da sua conta. Os dois campos são
          obrigatórios.
        </p>
      </header>
      <SignInForm />
      <p className="mt-6 flex flex-wrap items-center gap-x-2 text-base text-muted-foreground">
        Ainda não tem uma conta?
        <Link
          href="/auth/sign-up"
          className="inline-flex min-h-11 items-center font-medium text-primary underline underline-offset-4"
        >
          Criar conta
        </Link>
      </p>
    </>
  );
}
