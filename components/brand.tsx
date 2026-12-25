import Image from "next/image";
import Link from "next/link";

export function Brand() {
  return (
    <Link
      href="/"
      className="inline-flex min-h-11 shrink-0 items-center rounded-[10px]"
      aria-label="gotchaNotes 首页"
    >
      <Image
        src="/assets/brand/logo-horizontal.svg"
        alt="gotchaNotes"
        width={260}
        height={56}
        priority
        unoptimized
        className="h-10 w-auto"
      />
    </Link>
  );
}
