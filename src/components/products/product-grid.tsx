import type { ReactNode } from "react";

/** Shared by the list and its skeleton, so both take the same space. */
export function ProductGrid({ children }: { children: ReactNode }) {
  return (
    <ul
      role="list"
      className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3"
    >
      {children}
    </ul>
  );
}
