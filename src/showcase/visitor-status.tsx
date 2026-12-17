"use client";

import Link from "next/link";
import { useRef } from "react";

import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { endVisit, useVisit } from "./store";

const actionClassName = "h-11 rounded-xl px-4 text-sm";

export function VisitorStatus() {
  const visit = useVisit();
  const dialogRef = useRef<HTMLDialogElement>(null);

  if (!visit) {
    return (
      <Link
        href="/auth/sign-in"
        className={cn(buttonVariants({ size: "lg" }), actionClassName)}
      >
        Informar nome
      </Link>
    );
  }

  function signOut() {
    dialogRef.current?.close();
    endVisit();
    // The button that had the focus is gone.
    document.querySelector("main")?.focus();
  }

  return (
    <div className="flex min-w-0 flex-wrap items-center gap-3">
      <p className="min-w-0 text-sm font-medium wrap-anywhere">
        <span className="sr-only">Nome informado: </span>
        {visit.firstName}
      </p>
      <Button
        variant="outline"
        size="lg"
        className={actionClassName}
        onClick={() => dialogRef.current?.showModal()}
      >
        Sair
      </Button>
      <dialog
        ref={dialogRef}
        aria-labelledby="sign-out-title"
        aria-describedby="sign-out-description"
        className="m-auto w-[calc(100%-2.5rem)] max-w-md rounded-2xl border bg-card p-6 text-foreground backdrop:bg-foreground/50 sm:p-8"
      >
        <h2 id="sign-out-title" className="font-heading text-2xl font-medium">
          Sair da demonstração?
        </h2>
        <p id="sign-out-description" className="mt-3 text-base">
          O seu nome e as suas avaliações serão apagados deste navegador. Não é
          possível desfazer.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button
            variant="outline"
            size="lg"
            className={actionClassName}
            onClick={() => dialogRef.current?.close()}
          >
            Cancelar
          </Button>
          <Button size="lg" className={actionClassName} onClick={signOut}>
            Sair e apagar
          </Button>
        </div>
      </dialog>
    </div>
  );
}
