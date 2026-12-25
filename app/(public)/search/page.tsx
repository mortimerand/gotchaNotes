import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { DemoCard } from "@/components/demo-card";
import { EmptyState } from "@/components/empty-state";
import { NoteCard } from "@/components/note-card";
import { SearchForm } from "@/components/search-form";
import { assets } from "@/features/assets/data";
import { demos } from "@/features/demos/data";
import { getNoteSearchText, notes } from "@/features/notes/data";

export const metadata: Metadata = {
  title: "搜索",
  description: "搜索 gotchaNotes 的笔记、图片与实验项目。",
};

type SearchType = "all" | "notes" | "assets" | "demos";

type SearchPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

const filters: { value: SearchType; label: string }[] = [
  { value: "all", label: "全部" },
  { value: "notes", label: "笔记" },
  { value: "assets", label: "图片" },
  { value: "demos", label: "实验项目" },
];

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const params = await searchParams;
  const query = typeof params.q === "string" ? params.q.trim() : "";
  const requestedType = typeof params.type === "string" ? params.type : "all";
  const type: SearchType = filters.some((filter) => filter.value === requestedType)
    ? (requestedType as SearchType)
    : "all";
  const normalizedQuery = query.toLocaleLowerCase("zh-CN");
  const matches = (...values: string[]) =>
    values.some((value) => value.toLocaleLowerCase("zh-CN").includes(normalizedQuery));

  const matchedNotes = query && (type === "all" || type === "notes")
    ? notes.filter((note) =>
        matches(note.title, note.excerpt, note.category, getNoteSearchText(note.slug), ...note.tags),
      )
    : [];
  const matchedAssets = query && (type === "all" || type === "assets")
    ? assets.filter((asset) => matches(asset.title, asset.altText, asset.category, ...asset.tags))
    : [];
  const matchedDemos = query && (type === "all" || type === "demos")
    ? demos.filter((demo) => matches(demo.title, demo.summary, ...demo.tags))
    : [];
  const resultCount = matchedNotes.length + matchedAssets.length + matchedDemos.length;

  const filterHref = (value: SearchType) => {
    const search = new URLSearchParams();
    if (query) search.set("q", query);
    if (value !== "all") search.set("type", value);
    const suffix = search.toString();
    return suffix ? `/search?${suffix}` : "/search";
  };

  return (
    <div className="site-container py-8 sm:py-10">
      <div className="mx-auto max-w-3xl">
        <h1 className="page-title">搜索</h1>
        <p className="page-description">查找笔记标题与正文、图片标题与标签、项目名称与描述。</p>
        <div className="mt-6">
          <SearchForm defaultValue={query} type={type} large />
        </div>
        <nav className="mt-5 flex gap-2 overflow-x-auto pb-1" aria-label="搜索内容类型">
          {filters.map((filter) => (
            <Link
              key={filter.value}
              href={filterHref(filter.value)}
              aria-current={type === filter.value ? "page" : undefined}
              className={`flex min-h-10 shrink-0 items-center rounded-lg px-4 text-sm ${
                type === filter.value
                  ? "bg-clay-700 font-medium text-white"
                  : "border border-line bg-surface text-muted hover:border-clay-300 hover:text-ink"
              }`}
            >
              {filter.label}
            </Link>
          ))}
        </nav>
      </div>

      <div className="mx-auto mt-8 max-w-5xl">
        {query && resultCount > 0 ? (
          <div>
            <p className="mb-5 text-sm text-muted">
              找到 <span className="font-medium text-ink">{resultCount}</span> 条与“{query}”相关的内容
            </p>
            {matchedNotes.length > 0 && (
              <section>
                <h2 className="mb-4 text-lg font-semibold">笔记</h2>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {matchedNotes.map((note) => (
                    <NoteCard key={note.slug} note={note} />
                  ))}
                </div>
              </section>
            )}
            {matchedAssets.length > 0 && (
              <section className="mt-8">
                <h2 className="mb-4 text-lg font-semibold">图片</h2>
                <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
                  {matchedAssets.map((asset) => (
                    <figure key={asset.id} className="surface-card overflow-hidden">
                      <Image
                        src={asset.src}
                        alt={asset.altText}
                        width={asset.width}
                        height={asset.height}
                        className="aspect-square w-full object-cover"
                      />
                      <figcaption className="p-3 text-sm font-medium">{asset.title}</figcaption>
                    </figure>
                  ))}
                </div>
              </section>
            )}
            {matchedDemos.length > 0 && (
              <section className="mt-8">
                <h2 className="mb-4 text-lg font-semibold">实验项目</h2>
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {matchedDemos.map((demo) => (
                    <DemoCard key={demo.slug} demo={demo} />
                  ))}
                </div>
              </section>
            )}
          </div>
        ) : (
          <EmptyState
            illustration="ginkgo"
            title={query ? "没有找到相关内容" : "输入关键词开始搜索"}
            description={
              query
                ? `没有找到与“${query}”匹配的已公开内容，可以尝试其他关键词或内容类型。`
                : "可搜索已公开的笔记、图片和实验项目。"
            }
          />
        )}
      </div>
    </div>
  );
}
