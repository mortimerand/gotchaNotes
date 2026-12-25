import Link from "next/link";
import { ArrowLeft, FileQuestion } from "lucide-react";
import { Brand } from "@/components/brand";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col">
      <header className="border-b border-line bg-surface">
        <div className="site-container flex h-[72px] items-center">
          <Brand />
        </div>
      </header>
      <div className="site-container flex flex-1 items-center justify-center py-12">
        <div className="text-center">
          <FileQuestion className="mx-auto size-10 text-clay-600" aria-hidden="true" />
          <h1 className="mt-5 text-2xl font-semibold">页面不存在</h1>
          <p className="mt-3 text-sm text-muted">该页面可能已移动，或内容尚未公开。</p>
          <Link href="/" className="primary-button mt-6">
            <ArrowLeft className="size-4" aria-hidden="true" />
            返回首页
          </Link>
        </div>
      </div>
    </main>
  );
}
