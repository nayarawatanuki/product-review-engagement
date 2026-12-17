"use client";

import { PLATFORM_URL } from "@/config/site";

import { useIsTemporary } from "./store";

export function ShowcaseNotice() {
  const isTemporary = useIsTemporary();

  return (
    <aside aria-label="Sobre esta demonstração" className="bg-accent">
      <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center gap-x-4 px-5 text-sm text-accent-foreground sm:px-8">
        <p className="py-2">
          Esta é uma demonstração. As suas avaliações ficam só neste navegador.
        </p>
        <a
          href={PLATFORM_URL}
          className="inline-flex min-h-11 items-center font-medium underline underline-offset-4"
        >
          Acessar a versão completa
        </a>
        <output aria-live="polite" className="basis-full font-medium">
          {isTemporary &&
            "Este navegador não permite guardar dados. O nome e as avaliações serão perdidos ao recarregar a página."}
        </output>
      </div>
    </aside>
  );
}
