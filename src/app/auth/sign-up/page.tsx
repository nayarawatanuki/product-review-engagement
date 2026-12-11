import type { Metadata } from "next";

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
    </>
  );
}
