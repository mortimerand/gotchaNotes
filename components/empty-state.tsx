import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import { ArrowRight } from "lucide-react";

type EmptyStateProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  actionHref?: string;
  actionLabel?: string;
  compact?: boolean;
};

export function EmptyState({
  icon: Icon,
  title,
  description,
  actionHref,
  actionLabel,
  compact = false,
}: EmptyStateProps) {
  return (
    <div
      className={`surface-card flex flex-col items-center justify-center border-dashed px-6 text-center shadow-none ${
        compact ? "min-h-44 py-7" : "min-h-[300px] py-12"
      }`}
    >
      <span className="mb-4 flex size-12 items-center justify-center rounded-xl bg-sage-100 text-sage-600">
        <Icon className="size-5" aria-hidden="true" />
      </span>
      <h3 className="text-base font-medium text-ink">{title}</h3>
      <p className="mt-2 max-w-md text-sm leading-6 text-muted">{description}</p>
      {actionHref && actionLabel && (
        <Link
          href={actionHref}
          className="mt-4 inline-flex min-h-11 items-center gap-1.5 rounded-lg text-sm font-medium text-sage-700 hover:text-sage-800"
        >
          {actionLabel}
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
