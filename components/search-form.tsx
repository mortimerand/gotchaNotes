import { Search } from "lucide-react";

type SearchFormProps = {
  defaultValue?: string;
  placeholder?: string;
  type?: "notes" | "assets" | "demos" | "all";
  large?: boolean;
};

export function SearchForm({
  defaultValue = "",
  placeholder = "搜索标题、标签与内容",
  type = "all",
  large = false,
}: SearchFormProps) {
  return (
    <form action="/search" role="search" className="relative w-full">
      {type !== "all" && <input type="hidden" name="type" value={type} />}
      <Search
        className={`pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted ${
          large ? "size-5" : "size-[18px]"
        }`}
        aria-hidden="true"
      />
      <input
        type="search"
        name="q"
        defaultValue={defaultValue}
        placeholder={placeholder}
        aria-label="搜索关键词"
        className={`w-full rounded-xl border border-line bg-white pl-11 pr-14 text-sm text-ink outline-none transition placeholder:text-muted/75 focus:border-sage-500 focus:ring-2 focus:ring-sage-100 ${
          large ? "h-14 text-base shadow-card" : "h-11"
        }`}
      />
      <button
        type="submit"
        className="absolute right-1 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-lg text-muted transition-colors hover:bg-sage-100 hover:text-sage-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage-500"
        aria-label="提交搜索"
      >
        <Search className="size-[18px]" aria-hidden="true" />
      </button>
    </form>
  );
}
