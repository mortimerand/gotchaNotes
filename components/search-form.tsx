import { AssetIcon } from "@/components/asset-icon";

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
      <span className={`pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 ${large ? "size-5" : "size-[18px]"}`}>
        <AssetIcon name="search" size={large ? 20 : 18} />
      </span>
      <input
        type="search"
        name="q"
        defaultValue={defaultValue}
        placeholder={placeholder}
        aria-label="搜索关键词"
        className={`w-full rounded-xl border border-line bg-surface pl-11 pr-14 text-sm text-ink outline-none transition placeholder:text-muted/75 focus:border-clay-500 focus:ring-2 focus:ring-clay-100 ${
          large ? "h-14 text-base shadow-card" : "h-11"
        }`}
      />
      <button
        type="submit"
        className="absolute right-1 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-[10px] text-muted transition-colors hover:bg-clay-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-clay-500"
        aria-label="提交搜索"
      >
        <AssetIcon name="search" size={18} />
      </button>
    </form>
  );
}
