import type { Metadata } from "next";
import { SearchForm } from "@/components/search-form";
import { assets } from "@/features/assets/data";
import { GalleryBrowser } from "@/features/assets/gallery-browser";

export const metadata: Metadata = {
  title: "图库",
  description: "浏览 gotchaNotes 的公开图片资源。",
};

export default function GalleryPage() {
  return (
    <div className="site-container py-8 sm:py-10">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <h1 className="page-title">图库</h1>
          <p className="page-description">浏览独立管理、可跨笔记复用的图片资源。</p>
        </div>
        <div className="w-full sm:max-w-md">
          <SearchForm placeholder="搜索图片标题与标签" type="assets" />
        </div>
      </div>
      <GalleryBrowser assets={assets} />
    </div>
  );
}
