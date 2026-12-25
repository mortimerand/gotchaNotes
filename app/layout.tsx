import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL ?? "https://trichubby.cn"),
  title: {
    default: "gotchaNotes",
    template: "%s · gotchaNotes",
  },
  description: "gotchaNotes 个人知识库与技术实验室，收录笔记、图片资源与实验项目。",
  applicationName: "gotchaNotes",
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#FAF6EF",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
