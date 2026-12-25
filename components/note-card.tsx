import Image from "next/image";
import Link from "next/link";
import { CalendarDays } from "lucide-react";
import type { Note } from "@/features/notes/data";

export function NoteCard({ note, layout = "grid" }: { note: Note; layout?: "grid" | "list" }) {
  return (
    <article
      className={`surface-card group overflow-hidden transition hover:border-sage-300 hover:shadow-md ${
        layout === "list" ? "sm:flex sm:items-center" : ""
      }`}
    >
      {note.cover && (
        <div
          className={`relative overflow-hidden bg-sage-100 ${
            layout === "list" ? "aspect-[16/9] sm:w-52 sm:shrink-0" : "aspect-[16/9]"
          }`}
        >
          <Image
            src={note.cover}
            alt=""
            fill
            sizes={layout === "list" ? "208px" : "(max-width: 768px) 100vw, 33vw"}
            className="object-cover transition duration-300 group-hover:scale-[1.02]"
          />
        </div>
      )}
      <div className="p-5">
        <p className="mb-2 text-xs font-medium text-sage-700">{note.category}</p>
        <h3 className="text-base font-semibold leading-6 text-ink">
          <Link href={`/notes/${note.slug}`} className="rounded group-hover:text-sage-700">
            {note.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-6 text-muted">{note.excerpt}</p>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-muted">
          <div className="flex flex-wrap gap-2">
            {note.tags.map((tag) => (
              <span key={tag} className="rounded-md bg-sage-50 px-2 py-1 text-sage-700">
                {tag}
              </span>
            ))}
          </div>
          <time dateTime={note.updatedAt} className="inline-flex items-center gap-1.5">
            <CalendarDays className="size-3.5" aria-hidden="true" />
            {note.updatedAt}
          </time>
        </div>
      </div>
    </article>
  );
}
