import Link from "next/link";
import {
  Activity,
  Code2,
  Dumbbell,
  FlaskConical,
  LayoutGrid,
  Sprout,
  type LucideIcon,
} from "lucide-react";
import type { Category, CategoryIcon } from "@/features/taxonomy/data";

const icons: Record<CategoryIcon, LucideIcon> = {
  activity: Activity,
  botany: Sprout,
  biology: FlaskConical,
  training: Dumbbell,
  code: Code2,
  other: LayoutGrid,
};

export function CategoryCard({ category }: { category: Category }) {
  const Icon = icons[category.icon];

  return (
    <Link
      href={`/notes?category=${category.slug}`}
      className="surface-card group flex min-h-40 flex-col items-center justify-center px-4 py-6 text-center transition duration-200 hover:-translate-y-0.5 hover:border-sage-300 hover:shadow-md"
    >
      <span className="mb-4 flex size-12 items-center justify-center rounded-2xl bg-sage-100 text-sage-600 transition-colors group-hover:bg-sage-200 group-hover:text-sage-700">
        <Icon className="size-6" strokeWidth={1.8} aria-hidden="true" />
      </span>
      <h3 className="text-[15px] font-medium text-ink group-hover:text-sage-700">
        {category.name}
      </h3>
      <p className="mt-2 hidden text-xs leading-5 text-muted sm:block">{category.description}</p>
    </Link>
  );
}
