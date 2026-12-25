import Link from "next/link";

const links = [
  { href: "/notes", label: "笔记" },
  { href: "/lab", label: "实验室" },
  { href: "/gallery", label: "图库" },
  { href: "/tags", label: "标签" },
];

export function SiteFooter() {
  return (
    <footer className="mt-12 border-t border-line/80 bg-white/60">
      <div className="site-container flex min-h-20 flex-col items-center justify-between gap-3 py-5 text-xs text-muted sm:flex-row">
        <p>© 2026 gotchaNotes</p>
        <nav className="flex items-center gap-5" aria-label="页脚导航">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="rounded hover:text-sage-700">
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
