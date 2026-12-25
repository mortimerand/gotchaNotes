"use client";

import Link from "next/link";
import { FileText, Folder, Grid2X2, List } from "lucide-react";
import { useEffect, useState } from "react";
import { EmptyState } from "@/components/empty-state";
import { NoteCard } from "@/components/note-card";
import type { Note } from "@/features/notes/data";
import type { Category } from "@/features/taxonomy/data";

type NotesBrowserProps = {
  allNotes: Note[];
  visibleNotes: Note[];
  categories: Category[];
  activeCategory?: string;
  hasQuery: boolean;
};

export function NotesBrowser({
  allNotes,
  visibleNotes,
  categories,
  activeCategory,
  hasQuery,
}: NotesBrowserProps) {
  const [layout, setLayout] = useState<"grid" | "list">("grid");

  useEffect(() => {
    const saved = sessionStorage.getItem("gotchanotes-notes-layout");
    if (saved === "grid" || saved === "list") setLayout(saved);
  }, []);

  const changeLayout = (value: "grid" | "list") => {
    setLayout(value);
    sessionStorage.setItem("gotchanotes-notes-layout", value);
  };

  return (
    <div className="mt-8 grid items-start gap-6 lg:grid-cols-[220px_minmax(0,1fr)]">
      <aside className="surface-card hidden p-3 shadow-none lg:block" aria-label="笔记分类">
        <Link
          href="/notes"
          className={`flex min-h-11 items-center gap-2.5 rounded-lg px-3 text-sm ${
            !activeCategory
              ? "bg-sage-100 font-medium text-sage-700"
              : "text-muted hover:bg-sage-50 hover:text-ink"
          }`}
        >
          <Folder className="size-4" aria-hidden="true" />
          <span className="flex-1">全部笔记</span>
          <span className="text-xs">{allNotes.length}</span>
        </Link>
        <div className="mt-2 space-y-1">
          {categories.map((category) => {
            const count = allNotes.filter((note) => note.category === category.name).length;
            return (
              <Link
                key={category.slug}
                href={`/notes?category=${category.slug}`}
                aria-current={activeCategory === category.slug ? "page" : undefined}
                className={`flex min-h-11 items-center gap-2.5 rounded-lg px-3 text-sm ${
                  activeCategory === category.slug
                    ? "bg-sage-100 font-medium text-sage-700"
                    : "text-muted hover:bg-sage-50 hover:text-ink"
                }`}
              >
                <Folder className="size-4" aria-hidden="true" />
                <span className="flex-1">{category.name}</span>
                <span className="text-xs">{count}</span>
              </Link>
            );
          })}
        </div>
      </aside>

      <div className="min-w-0">
        <div className="mb-4 flex items-center justify-between gap-4">
          <p className="text-sm text-muted">
            <span className="font-medium text-ink">{visibleNotes.length}</span> 篇笔记
          </p>
          <div className="flex rounded-lg border border-line bg-white p-1" aria-label="笔记布局">
            <button
              type="button"
              onClick={() => changeLayout("grid")}
              aria-label="网格视图"
              aria-pressed={layout === "grid"}
              className={`flex size-9 items-center justify-center rounded-md ${
                layout === "grid" ? "bg-sage-100 text-sage-700" : "text-muted hover:text-ink"
              }`}
            >
              <Grid2X2 className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => changeLayout("list")}
              aria-label="列表视图"
              aria-pressed={layout === "list"}
              className={`flex size-9 items-center justify-center rounded-md ${
                layout === "list" ? "bg-sage-100 text-sage-700" : "text-muted hover:text-ink"
              }`}
            >
              <List className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        <nav className="mb-5 flex gap-2 overflow-x-auto pb-2 lg:hidden" aria-label="笔记分类">
          <Link
            href="/notes"
            className={`flex min-h-10 shrink-0 items-center rounded-lg px-4 text-sm ${
              !activeCategory ? "bg-sage-700 text-white" : "border border-line bg-white text-muted"
            }`}
          >
            全部
          </Link>
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/notes?category=${category.slug}`}
              className={`flex min-h-10 shrink-0 items-center rounded-lg px-4 text-sm ${
                activeCategory === category.slug
                  ? "bg-sage-700 text-white"
                  : "border border-line bg-white text-muted"
              }`}
            >
              {category.name}
            </Link>
          ))}
        </nav>

        {visibleNotes.length > 0 ? (
          <div className={layout === "grid" ? "grid gap-5 sm:grid-cols-2 xl:grid-cols-3" : "space-y-4"}>
            {visibleNotes.map((note) => (
              <NoteCard key={note.slug} note={note} layout={layout} />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={FileText}
            title={activeCategory ? "该分类暂无已发布笔记" : hasQuery ? "没有找到相关笔记" : "暂无已发布笔记"}
            description="已发布且公开的笔记会显示在这里。"
            actionHref={activeCategory || hasQuery ? "/notes" : undefined}
            actionLabel="查看全部笔记"
          />
        )}
      </div>
    </div>
  );
}
