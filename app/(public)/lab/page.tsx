import type { Metadata } from "next";
import { Beaker } from "lucide-react";
import { DemoCard } from "@/components/demo-card";
import { EmptyState } from "@/components/empty-state";
import { SearchForm } from "@/components/search-form";
import { demos } from "@/features/demos/data";

export const metadata: Metadata = {
  title: "实验室",
  description: "浏览 gotchaNotes 的算法演示、数据可视化与交互项目。",
};

export default function LabPage() {
  return (
    <div className="site-container py-8 sm:py-10">
      <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
        <div>
          <h1 className="page-title">实验室</h1>
          <p className="page-description">算法演示、数据可视化、交互应用与工具。</p>
        </div>
        <div className="w-full sm:max-w-md">
          <SearchForm placeholder="搜索实验项目" type="demos" />
        </div>
      </div>
      <div className="mt-8">
        {demos.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {demos.map((demo) => (
              <DemoCard key={demo.slug} demo={demo} />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={Beaker}
            title="暂无已发布项目"
            description="可嵌入或独立打开的实验项目发布后会显示在这里。"
          />
        )}
      </div>
    </div>
  );
}
