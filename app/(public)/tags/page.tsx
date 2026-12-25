import type { Metadata } from "next";
import Link from "next/link";
import { Tags } from "lucide-react";
import { EmptyState } from "@/components/empty-state";
import { assets } from "@/features/assets/data";
import { demos } from "@/features/demos/data";
import { notes } from "@/features/notes/data";

export const metadata: Metadata = {
  title: "标签",
  description: "通过统一标签检索笔记、图片与实验项目。",
};

export default function TagsPage() {
  const tags = Array.from(
    new Set([
      ...notes.flatMap((note) => note.tags),
      ...assets.flatMap((asset) => asset.tags),
      ...demos.flatMap((demo) => demo.tags),
    ]),
  ).sort((a, b) => a.localeCompare(b, "zh-CN"));

  return (
    <div className="site-container py-8 sm:py-10">
      <h1 className="page-title">标签</h1>
      <p className="page-description">跨笔记、图片和实验项目查找相关主题。</p>
      <div className="mt-8">
        {tags.length > 0 ? (
          <div className="surface-card flex flex-wrap gap-3 p-6 shadow-none">
            {tags.map((tag) => (
              <Link
                key={tag}
                href={`/search?q=${encodeURIComponent(tag)}`}
                className="inline-flex min-h-11 items-center rounded-lg border border-line bg-sage-50 px-4 text-sm text-sage-700 hover:border-sage-300 hover:bg-sage-100"
              >
                # {tag}
              </Link>
            ))}
          </div>
        ) : (
          <EmptyState
            icon={Tags}
            title="暂无标签"
            description="内容添加标签后，可从这里进行跨类型检索。"
          />
        )}
      </div>
    </div>
  );
}
