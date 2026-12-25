import Image from "next/image";

export type AssetIconName =
  | "activity"
  | "bell"
  | "bookmark"
  | "check"
  | "clock"
  | "close"
  | "code"
  | "download"
  | "edit"
  | "external"
  | "filter"
  | "flask"
  | "folder"
  | "gallery"
  | "grid"
  | "home"
  | "image"
  | "leaf"
  | "list"
  | "menu"
  | "more"
  | "note"
  | "plus"
  | "search"
  | "settings"
  | "tag"
  | "trash"
  | "upload"
  | "user";

type AssetIconProps = {
  name: AssetIconName;
  size?: number;
  alt?: string;
  className?: string;
};

export function AssetIcon({ name, size = 20, alt = "", className }: AssetIconProps) {
  return (
    <Image
      src={`/assets/icons/${name}.svg`}
      alt={alt}
      width={size}
      height={size}
      className={className}
      aria-hidden={!alt}
      unoptimized
    />
  );
}
