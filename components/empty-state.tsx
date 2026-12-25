import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

type EmptyStateProps = {
  illustration: "fern" | "ginkgo" | "leaf-cluster";
  title: string;
  description: string;
  actionHref?: string;
  actionLabel?: string;
  compact?: boolean;
};

export function EmptyState({
  illustration,
  title,
  description,
  actionHref,
  actionLabel,
  compact = false,
}: EmptyStateProps) {
  return (
    <div
      className={`surface-card flex flex-col items-center justify-center border-dashed px-6 text-center shadow-none ${
        compact ? "min-h-52 py-8" : "min-h-[320px] py-12"
      }`}
    >
      <Image
        src={`/assets/illustrations/png/${illustration}.png`}
        alt=""
        width={160}
        height={160}
        className={`mb-2 object-contain ${compact ? "size-20" : "size-24"}`}
      />
      <h3 className="text-base font-medium text-ink">{title}</h3>
      <p className="mt-2 max-w-md text-sm leading-6 text-muted">{description}</p>
      {actionHref && actionLabel && (
        <Link
          href={actionHref}
          className="mt-4 inline-flex min-h-11 items-center gap-1.5 rounded-[10px] text-sm font-medium text-clay-700 hover:text-clay-800"
        >
          {actionLabel}
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
