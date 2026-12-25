"use client";

import Image from "next/image";
import { Columns3, Grid2X2, ImageOff } from "lucide-react";
import { useEffect, useState } from "react";
import { EmptyState } from "@/components/empty-state";
import type { Asset } from "@/features/assets/data";

export function GalleryBrowser({ assets }: { assets: Asset[] }) {
  const [layout, setLayout] = useState<"grid" | "masonry">("grid");

  useEffect(() => {
    const saved = sessionStorage.getItem("gotchanotes-gallery-layout");
    if (saved === "grid" || saved === "masonry") setLayout(saved);
  }, []);

  const changeLayout = (value: "grid" | "masonry") => {
    setLayout(value);
    sessionStorage.setItem("gotchanotes-gallery-layout", value);
  };

  return (
    <div className="mt-8">
      <div className="mb-4 flex items-center justify-between gap-4">
        <p className="text-sm text-muted">
          <span className="font-medium text-ink">{assets.length}</span> 张图片
        </p>
        <div className="flex rounded-lg border border-line bg-white p-1" aria-label="图库布局">
          <button
            type="button"
            onClick={() => changeLayout("grid")}
            aria-label="规则网格"
            aria-pressed={layout === "grid"}
            className={`flex size-9 items-center justify-center rounded-md ${
              layout === "grid" ? "bg-sage-100 text-sage-700" : "text-muted hover:text-ink"
            }`}
          >
            <Grid2X2 className="size-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => changeLayout("masonry")}
            aria-label="瀑布流"
            aria-pressed={layout === "masonry"}
            className={`flex size-9 items-center justify-center rounded-md ${
              layout === "masonry" ? "bg-sage-100 text-sage-700" : "text-muted hover:text-ink"
            }`}
          >
            <Columns3 className="size-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {assets.length > 0 ? (
        <div
          className={
            layout === "grid"
              ? "grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4"
              : "columns-2 gap-4 md:columns-3 xl:columns-4"
          }
        >
          {assets.map((asset) => (
            <figure
              key={asset.id}
              className={`surface-card overflow-hidden ${layout === "masonry" ? "mb-4 break-inside-avoid" : ""}`}
            >
              <Image
                src={asset.src}
                alt={asset.altText}
                width={asset.width}
                height={asset.height}
                sizes="(max-width: 768px) 50vw, 25vw"
                className={layout === "grid" ? "aspect-square w-full object-cover" : "h-auto w-full"}
              />
              <figcaption className="p-3 text-sm font-medium">{asset.title}</figcaption>
            </figure>
          ))}
        </div>
      ) : (
        <EmptyState
          icon={ImageOff}
          title="暂无公开图片"
          description="上传并公开的图片资源会显示在这里，原始比例将被保留。"
        />
      )}
    </div>
  );
}
