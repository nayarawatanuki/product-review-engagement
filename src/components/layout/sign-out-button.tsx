"use client";

import { useMutation } from "@tanstack/react-query";

import { Button } from "@/components/ui/button";
import { useTRPC } from "@/trpc/provider";

export function SignOutButton() {
  const trpc = useTRPC();
  const signOut = useMutation(
    trpc["sign-out"].mutationOptions({
      // A full page load, unlike the router, also discards the pages and data
      // of the account that are still in memory.
      onSuccess: () => window.location.replace("/"),
    }),
  );
  const isBusy = signOut.isPending || signOut.isSuccess;

  return (
    <>
      <Button
        variant="outline"
        size="lg"
        className="h-11 rounded-xl px-4 text-sm"
        disabled={isBusy}
        focusableWhenDisabled
        onClick={() => signOut.mutate()}
      >
        {isBusy ? "Saindo…" : "Sair"}
      </Button>
      {signOut.error && (
        <p role="alert" className="basis-full text-sm text-destructive">
          {/* Without `data`, the message is the browser's own, in English. */}
          {signOut.error.data
            ? signOut.error.message
            : "Não foi possível conectar ao servidor. Verifique sua conexão e tente novamente."}
        </p>
      )}
      <output aria-live="polite" className="sr-only">
        {signOut.isPending ? "Saindo…" : ""}
      </output>
    </>
  );
}
