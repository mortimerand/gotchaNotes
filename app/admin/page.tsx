import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, LockKeyhole } from "lucide-react";
import { Brand } from "@/components/brand";

export const metadata: Metadata = {
  title: "管理入口",
  robots: { index: false, follow: false },
};

export default function AdminPage() {
  return (
    <main className="flex min-h-screen flex-col bg-canvas">
      <header className="border-b border-line bg-surface">
        <div className="site-container flex h-[72px] items-center">
          <Brand />
        </div>
      </header>
      <div className="site-container flex flex-1 items-center justify-center py-12">
        <section className="surface-card w-full max-w-md p-8 text-center sm:p-10">
          <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-clay-100 text-clay-700">
            <LockKeyhole className="size-6" aria-hidden="true" />
          </span>
          <h1 className="mt-6 text-2xl font-semibold">管理后台</h1>
          <p className="mt-3 text-sm leading-6 text-muted">
            管理员认证尚未配置，内容管理功能将在认证接入后开放。
          </p>
          <Link href="/" className="secondary-button mt-6 w-full">
            <ArrowLeft className="size-4" aria-hidden="true" />
            返回首页
          </Link>
        </section>
      </div>
    </main>
  );
}
