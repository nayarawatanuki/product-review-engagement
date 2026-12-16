import type { Metadata } from "next";

import { Skeleton } from "@/components/ui/skeleton";

export const metadata: Metadata = {
  title: "Produtos",
};

const PLACEHOLDERS = ["first", "second", "third"];

export default function HomePage() {
  return (
    <>
      <h1 className="font-heading text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
        Produtos
      </h1>
      <div
        aria-hidden="true"
        className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {PLACEHOLDERS.map((placeholder) => (
          <Skeleton key={placeholder} className="h-72 rounded-2xl" />
        ))}
      </div>
    </>
  );
}
