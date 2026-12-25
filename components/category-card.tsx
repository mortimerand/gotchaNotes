import Link from "next/link";
import { Dumbbell } from "lucide-react";
import { AssetIcon, type AssetIconName } from "@/components/asset-icon";
import type { Category, CategoryIcon } from "@/features/taxonomy/data";

const icons: Record<CategoryIcon, AssetIconName | null> = {
  activity: "activity",
  botany: "leaf",
  biology: "flask",
  training: null,
  code: "code",
  other: "grid",
};

export function CategoryCard({ category }: { category: Category }) {
  const icon = icons[category.icon];

  return (
    <Link
      href={`/notes?category=${category.slug}`}
      className="surface-card group flex min-h-40 flex-col items-center justify-center px-4 py-6 text-center transition duration-200 hover:-translate-y-0.5 hover:border-clay-300 hover:shadow-popover"
    >
      <span className="mb-4 flex size-12 items-center justify-center rounded-2xl bg-clay-100 text-clay-600 transition-colors group-hover:bg-clay-200 group-hover:text-clay-700">
        {icon ? (
          <AssetIcon name={icon} size={26} />
        ) : (
          <Dumbbell className="size-6" strokeWidth={1.7} aria-hidden="true" />
        )}
      </span>
      <h3 className="text-[15px] font-medium text-ink group-hover:text-clay-700">
        {category.name}
      </h3>
      <p className="mt-2 hidden text-xs leading-5 text-muted sm:block">{category.description}</p>
    </Link>
  );
}
