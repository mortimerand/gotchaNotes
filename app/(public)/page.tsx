import { Beaker, FileText } from "lucide-react";
import { CategoryCard } from "@/components/category-card";
import { DemoCard } from "@/components/demo-card";
import { EmptyState } from "@/components/empty-state";
import { NoteCard } from "@/components/note-card";
import { SectionHeading } from "@/components/section-heading";
import { demos } from "@/features/demos/data";
import { notes } from "@/features/notes/data";
import { categories } from "@/features/taxonomy/data";

export default function HomePage() {
  return (
    <div className="site-container py-8 sm:py-10">
      <h1 className="sr-only">gotchaNotes 首页</h1>

      <section aria-labelledby="category-heading">
        <div className="mb-5">
          <h2 id="category-heading" className="text-xl font-semibold tracking-tight text-ink">
            分类
          </h2>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
          {categories.map((category) => (
            <CategoryCard key={category.slug} category={category} />
          ))}
        </div>
      </section>

      <section className="mt-10" aria-labelledby="recent-notes-heading">
        <SectionHeading id="recent-notes-heading" title="最近更新" href="/notes" linkLabel="全部笔记" />
        {notes.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {notes.slice(0, 4).map((note) => (
              <NoteCard key={note.slug} note={note} />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={FileText}
            title="暂无已发布笔记"
            description="笔记发布后会按更新时间显示在这里。"
            actionHref="/notes"
            actionLabel="进入笔记页"
            compact
          />
        )}
      </section>

      <section className="mt-10" aria-labelledby="recent-demos-heading">
        <SectionHeading id="recent-demos-heading" title="实验室项目" href="/lab" linkLabel="全部项目" />
        {demos.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {demos.slice(0, 3).map((demo) => (
              <DemoCard key={demo.slug} demo={demo} />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={Beaker}
            title="暂无已发布项目"
            description="实验项目发布后会显示在这里。"
            actionHref="/lab"
            actionLabel="进入实验室"
            compact
          />
        )}
      </section>
    </div>
  );
}
