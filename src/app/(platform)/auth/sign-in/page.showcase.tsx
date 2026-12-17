import type { Metadata } from "next";

import { VisitorForm } from "@/showcase/visitor-form";

export const metadata: Metadata = {
  title: "Informar nome",
};

export default function VisitorPage() {
  return (
    <div className="max-w-md">
      <header className="mb-8">
        <h1 className="font-heading text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
          Informar nome
        </h1>
        <p className="mt-2 text-base text-muted-foreground">
          O nome aparece nas suas avaliações. Ele e as avaliações ficam só neste
          navegador.
        </p>
      </header>
      <VisitorForm />
    </div>
  );
}
