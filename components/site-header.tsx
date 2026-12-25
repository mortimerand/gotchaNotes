"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, UserRound, X } from "lucide-react";
import { useState } from "react";
import { Brand } from "@/components/brand";

const navigation = [
  { href: "/", label: "首页" },
  { href: "/notes", label: "笔记" },
  { href: "/lab", label: "实验室" },
  { href: "/gallery", label: "图库" },
  { href: "/tags", label: "标签" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-white/95 shadow-header backdrop-blur">
      <div className="site-container flex h-[72px] items-center justify-between gap-5">
        <Brand />

        <nav className="hidden h-full items-center gap-1 md:flex" aria-label="主导航">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`relative flex h-full items-center px-4 text-[15px] transition-colors after:absolute after:inset-x-4 after:bottom-0 after:h-0.5 after:rounded-full after:transition-colors ${
                isActive(item.href)
                  ? "font-medium text-sage-700 after:bg-sage-600"
                  : "text-muted after:bg-transparent hover:text-ink"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-0.5">
          <Link
            href="/search"
            className={`icon-button ${pathname === "/search" ? "bg-sage-100 text-sage-700" : ""}`}
            aria-label="搜索"
          >
            <Search className="size-[19px]" aria-hidden="true" />
          </Link>
          <Link href="/admin" className="icon-button" aria-label="管理入口">
            <UserRound className="size-[19px]" aria-hidden="true" />
          </Link>
          <button
            type="button"
            className="icon-button md:hidden"
            aria-label={menuOpen ? "关闭导航菜单" : "打开导航菜单"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          className="border-t border-line bg-white px-5 py-3 md:hidden"
          aria-label="移动端主导航"
        >
          <div className="mx-auto grid max-w-site grid-cols-2 gap-2">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`flex min-h-11 items-center rounded-lg px-4 text-sm ${
                  isActive(item.href)
                    ? "bg-sage-100 font-medium text-sage-700"
                    : "text-muted hover:bg-sage-50 hover:text-ink"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
