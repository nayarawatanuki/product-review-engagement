import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

import { BowIcon } from "./bow-icon";

export function Logo({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5 font-heading text-2xl font-semibold tracking-tight text-foreground",
        className,
      )}
    >
      <span className="grid size-10 place-items-center rounded-2xl bg-accent text-primary">
        <BowIcon className="size-6" />
      </span>
      {siteConfig.name}
    </span>
  );
}
