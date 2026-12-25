"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AssetIcon } from "@/components/asset-icon";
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
    <header className="sticky top-0 z-50 border-b border-line bg-surface/95 shadow-header backdrop-blur">
      <div className="site-container flex h-[72px] items-center justify-between gap-5">
        <Brand />

        <nav className="hidden h-full items-center gap-1 md:flex" aria-label="主导航">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={`flex h-10 items-center rounded-[10px] px-4 text-[15px] transition-colors ${
                isActive(item.href)
                  ? "bg-clay-100 font-medium text-clay-700"
                  : "text-muted hover:bg-clay-50 hover:text-ink"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-0.5">
          <Link
            href="/search"
            className={`icon-button ${pathname === "/search" ? "bg-clay-100" : ""}`}
            aria-label="搜索"
          >
            <AssetIcon name="search" size={20} />
          </Link>
          <Link href="/admin" className="icon-button" aria-label="管理入口">
            <AssetIcon name="user" size={20} />
          </Link>
          <button
            type="button"
            className="icon-button md:hidden"
            aria-label={menuOpen ? "关闭导航菜单" : "打开导航菜单"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <AssetIcon name={menuOpen ? "close" : "menu"} size={20} />
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          className="border-t border-line bg-surface px-5 py-3 md:hidden"
          aria-label="移动端主导航"
        >
          <div className="mx-auto grid max-w-site grid-cols-2 gap-2">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`flex min-h-11 items-center rounded-[10px] px-4 text-sm ${
                  isActive(item.href)
                    ? "bg-clay-100 font-medium text-clay-700"
                    : "text-muted hover:bg-clay-50 hover:text-ink"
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
