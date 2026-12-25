import Image from "next/image";
import { AssetIcon } from "@/components/asset-icon";
import type { Demo } from "@/features/demos/data";

export function DemoCard({ demo }: { demo: Demo }) {
  return (
    <article className="surface-card group overflow-hidden transition hover:border-clay-300 hover:shadow-md">
      {demo.cover && (
        <div className="relative aspect-[16/8] overflow-hidden bg-clay-800">
          <Image
            src={demo.cover}
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover"
          />
        </div>
      )}
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-base font-semibold text-ink">{demo.title}</h3>
          <a
            href={demo.launchUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="icon-button -mr-2 -mt-2 size-9 shrink-0"
            aria-label={`在新窗口打开${demo.title}`}
          >
            <AssetIcon name="external" size={16} />
          </a>
        </div>
        <p className="mt-2 text-sm leading-6 text-muted">{demo.summary}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {demo.tags.map((tag) => (
            <span key={tag} className="rounded-md bg-clay-50 px-2 py-1 text-xs text-clay-700">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
