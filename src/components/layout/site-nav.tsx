"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Início" },
  { href: "/products", label: "Produtos" },
] as const;

/**
 * Marks the current page. The path of a product only exists at request time,
 * so this must be rendered inside a `<Suspense>` boundary.
 */
export function SiteNav() {
  // Addresses end with a slash on GitHub Pages.
  return <SiteNavLinks pathname={usePathname().replace(/(.)\/$/, "$1")} />;
}

/** Without `pathname`, it is the fallback: same links, none of them marked. */
export function SiteNavLinks({ pathname }: { pathname?: string }) {
  return (
    <nav aria-label="Principal">
      <ul className="-mx-3 flex gap-2">
        {links.map(({ href, label }) => (
          <li key={href}>
            <Link
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              className="flex min-h-11 min-w-11 items-center rounded-xl px-3 text-base font-medium text-foreground underline-offset-8 hover:underline aria-[current=page]:text-primary aria-[current=page]:underline aria-[current=page]:decoration-2"
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
