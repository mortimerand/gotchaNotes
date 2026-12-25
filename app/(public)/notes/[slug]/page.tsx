import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { AssetIcon } from "@/components/asset-icon";
import { getNoteBySlug, notes } from "@/features/notes/data";
import { categories } from "@/features/taxonomy/data";

type NotePageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return notes.map((note) => ({ slug: note.slug }));
}

export async function generateMetadata({ params }: NotePageProps): Promise<Metadata> {
  const { slug } = await params;
  const note = await getNoteBySlug(slug);
  if (!note) return { title: "笔记不存在" };
  return { title: note.title, description: note.excerpt };
}

export default async function NotePage({ params }: NotePageProps) {
  const { slug } = await params;
  const note = await getNoteBySlug(slug);
  if (!note) notFound();
  const category = categories.find((item) => item.name === note.category);

  return (
    <div className="site-container py-8 sm:py-10">
      <div className="mx-auto max-w-5xl">
        <Link href="/notes" className="secondary-button">
          <ArrowLeft className="size-4" aria-hidden="true" />
          返回笔记
        </Link>
        <article className="surface-card mt-6 overflow-hidden">
          <header className="border-b border-line px-6 py-8 sm:px-10 sm:py-10">
            {category && (
              <Link
                href={`/notes?category=${category.slug}`}
                className="inline-flex rounded text-sm font-medium text-clay-700 hover:text-clay-800"
              >
                {note.category}
              </Link>
            )}
            <h1 className="mt-3 text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
              {note.title}
            </h1>
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm text-muted">
              <time dateTime={note.updatedAt} className="inline-flex items-center gap-1.5">
                <AssetIcon name="clock" size={15} />
                更新于 {note.updatedAt}
              </time>
              <div className="flex flex-wrap gap-2">
                {note.tags.map((tag) => (
                  <Link
                    key={tag}
                    href={`/search?q=${encodeURIComponent(tag)}`}
                    className="rounded-md bg-clay-50 px-2.5 py-1 text-xs text-clay-700 hover:bg-clay-100"
                  >
                    # {tag}
                  </Link>
                ))}
              </div>
            </div>
          </header>
          <div
            className="note-content px-6 py-8 sm:px-10 sm:py-10"
            dangerouslySetInnerHTML={{ __html: note.html }}
          />
        </article>
      </div>
    </div>
  );
}
