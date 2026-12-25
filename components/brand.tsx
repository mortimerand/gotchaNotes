import Link from "next/link";
import { Sprout } from "lucide-react";

export function Brand() {
  return (
    <Link
      href="/"
      className="inline-flex min-h-11 shrink-0 items-center gap-2.5 rounded-lg"
      aria-label="gotchaNotes 首页"
    >
      <span className="flex size-9 items-center justify-center rounded-[10px] bg-sage-100 text-sage-700">
        <Sprout className="size-5" strokeWidth={2.2} aria-hidden="true" />
      </span>
      <span className="text-[19px] font-bold tracking-[-0.035em] text-ink">
        gotcha<span className="text-sage-700">Notes</span>
      </span>
    </Link>
  );
}
