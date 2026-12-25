import Link from "next/link";
import { ArrowRight } from "lucide-react";

type SectionHeadingProps = {
  id?: string;
  title: string;
  href?: string;
  linkLabel?: string;
};

export function SectionHeading({ id, title, href, linkLabel = "查看全部" }: SectionHeadingProps) {
  return (
    <div className="mb-5 flex items-center justify-between gap-4">
      <h2 id={id} className="text-xl font-semibold tracking-tight text-ink">{title}</h2>
      {href && (
        <Link
          href={href}
          className="inline-flex min-h-11 items-center gap-1.5 rounded-lg text-sm text-muted transition-colors hover:text-sage-700"
        >
          {linkLabel}
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      )}
    </div>
  );
}
