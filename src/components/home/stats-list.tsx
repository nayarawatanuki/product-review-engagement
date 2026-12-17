import { Package, Star, Users } from "lucide-react";

const numberFormatter = new Intl.NumberFormat("pt-BR", {
  notation: "compact",
  maximumFractionDigits: 1,
});

const items = [
  { key: "feedbacks", icon: Star, one: "Avaliação", many: "Avaliações" },
  { key: "products", icon: Package, one: "Produto", many: "Produtos" },
  { key: "accounts", icon: Users, one: "Pessoa", many: "Pessoas" },
] as const;

/** Totals still at zero are left out. */
export function StatsList({
  stats,
}: {
  stats: Record<(typeof items)[number]["key"], number>;
}) {
  const visibleItems = items.filter(({ key }) => stats[key]);
  if (visibleItems.length === 0) return null;

  return (
    <dl className="flex flex-wrap gap-x-10 gap-y-4">
      {visibleItems.map(({ key, icon: Icon, one, many }) => (
        <div
          key={key}
          className="grid grid-cols-[auto_1fr] items-center gap-x-3"
        >
          <dt className="order-last col-start-2 text-base text-accent-foreground">
            {stats[key] === 1 ? one : many}
          </dt>
          <dd className="col-span-2 grid grid-cols-subgrid items-center font-heading text-3xl leading-tight font-medium text-foreground">
            <Icon aria-hidden="true" className="size-6 text-primary" />
            {numberFormatter.format(stats[key])}
          </dd>
        </div>
      ))}
    </dl>
  );
}
