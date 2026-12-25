import type { Metadata } from "next";
import { SearchForm } from "@/components/search-form";
import { getNoteSearchText, notes } from "@/features/notes/data";
import { NotesBrowser } from "@/features/notes/notes-browser";
import { categories } from "@/features/taxonomy/data";

export const metadata: Metadata = {
  title: "笔记",
  description: "按分类和关键词浏览 gotchaNotes 已发布笔记。",
};

type NotesPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function NotesPage({ searchParams }: NotesPageProps) {
  const params = await searchParams;
  const category = typeof params.category === "string" ? params.category : undefined;
  const query = typeof params.q === "string" ? params.q.trim() : "";
  const activeCategory = categories.find((item) => item.slug === category);
  const normalizedQuery = query.toLocaleLowerCase("zh-CN");
  const visibleNotes = notes.filter((note) => {
    const inCategory = !activeCategory || note.category === activeCategory.name;
    const matchesQuery =
      !normalizedQuery ||
      [note.title, note.excerpt, note.category, getNoteSearchText(note.slug), ...note.tags].some((value) =>
        value.toLocaleLowerCase("zh-CN").includes(normalizedQuery),
      );
    return inCategory && matchesQuery;
  });

  return (
    <div className="site-container py-8 sm:py-10">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <h1 className="page-title">笔记</h1>
          <p className="page-description">按分类、标签与关键词查找已发布内容。</p>
        </div>
        <div className="w-full sm:max-w-md">
          <SearchForm defaultValue={query} placeholder="搜索笔记" type="notes" />
        </div>
      </div>
      <NotesBrowser
        allNotes={notes}
        visibleNotes={visibleNotes}
        categories={categories}
        activeCategory={activeCategory?.slug}
        hasQuery={Boolean(query)}
      />
    </div>
  );
}
