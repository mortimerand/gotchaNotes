import Image from "next/image";
import Link from "next/link";

const links = [
  { href: "/notes", label: "笔记" },
  { href: "/lab", label: "实验室" },
  { href: "/gallery", label: "图库" },
  { href: "/tags", label: "标签" },
];

export function SiteFooter() {
  return (
    <footer className="relative mt-12 overflow-hidden border-t border-line bg-surface/60">
      <Image
        src="/assets/illustrations/png/fern.png"
        alt=""
        width={180}
        height={180}
        className="pointer-events-none absolute -bottom-12 right-4 size-40 opacity-20 sm:right-16"
      />
      <div className="site-container relative flex min-h-20 flex-col items-center justify-between gap-3 py-5 text-xs text-muted sm:flex-row">
        <p>© 2026 gotchaNotes</p>
        <nav className="flex items-center gap-5" aria-label="页脚导航">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="rounded hover:text-clay-700">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
