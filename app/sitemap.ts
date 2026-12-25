import type { MetadataRoute } from "next";
import { notes } from "@/features/notes/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.SITE_URL ?? "https://trichubby.cn";
  const routes = ["", "/notes", "/lab", "/gallery", "/tags", "/search"];

  return [
    ...routes.map((route) => ({
      url: `${baseUrl}${route}`,
      changeFrequency: route === "" ? ("daily" as const) : ("weekly" as const),
    })),
    ...notes.map((note) => ({
      url: `${baseUrl}/notes/${note.slug}`,
      lastModified: note.updatedAt,
      changeFrequency: "weekly" as const,
    })),
  ];
}
